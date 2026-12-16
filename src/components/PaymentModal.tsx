import { useState, useRef, useEffect, type FormEvent } from "react";
import { X, Smartphone, Loader2, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { stkPushFn } from "@/routes/api/paylor/stk-push";
import { getPaymentStatusFn } from "@/routes/api/paylor/status";

export type BookingSummary = {
  origin: string;
  destination: string;
  date: string;
  passengers: number;
  amount: number; // KES per passenger
};

type Props = {
  booking: BookingSummary;
  onClose: () => void;
};

type PaymentStage = "form" | "pending" | "success" | "failed";

function formatPhone(raw: string): string {
  // Accept 07xx or +2547xx or 2547xx — normalise to 2547xxxxxxxx
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 10) return "254" + digits.slice(1);
  if (digits.startsWith("7") && digits.length === 9) return "254" + digits;
  return digits;
}

function generateRef(origin: string, destination: string): string {
  const stamp = Date.now().toString(36).toUpperCase();
  return `ENA-${origin.slice(0, 3).toUpperCase()}-${destination.slice(0, 3).toUpperCase()}-${stamp}`;
}

export function PaymentModal({ booking, onClose }: Props) {
  const total = booking.amount * booking.passengers;
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [stage, setStage] = useState<PaymentStage>("form");
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [mpesaReceipt, setMpesaReceipt] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollCount = useRef(0);
  const MAX_POLLS = 24; // 2 min at 5s intervals

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  function startPolling(txId: string) {
    pollCount.current = 0;
    pollRef.current = setInterval(async () => {
      pollCount.current += 1;
      try {
        const tx = await getPaymentStatusFn({ data: { transactionId: txId } });
        if (tx.status === "COMPLETED" || tx.status === "CONFIRMED") {
          clearInterval(pollRef.current!);
          setMpesaReceipt(tx.mpesaReceipt ?? tx.metadata?.mpesaReceipt ?? null);
          setStage("success");
        } else if (tx.status === "FAILED") {
          clearInterval(pollRef.current!);
          setErrorMessage("Payment was not completed. Please try again.");
          setStage("failed");
        } else if (pollCount.current >= MAX_POLLS) {
          clearInterval(pollRef.current!);
          setErrorMessage("Payment timed out. Check your M-Pesa messages and try again.");
          setStage("failed");
        }
      } catch {
        // network blip — keep polling
      }
    }, 5000);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formatted = formatPhone(phone);
    if (formatted.length !== 12 || !formatted.startsWith("254")) {
      setPhoneError("Enter a valid Kenyan number, e.g. 0712 345 678");
      return;
    }
    setPhoneError("");
    setStage("pending");
    const reference = generateRef(booking.origin, booking.destination);
    try {
      const result = await stkPushFn({
        data: {
          phone: formatted,
          amount: total,
          reference,
          description: `Ena Coach: ${booking.origin} → ${booking.destination}`,
        },
      });
      setTransactionId(result.transactionId);
      startPolling(result.transactionId);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not start payment. Try again.");
      setStage("failed");
    }
  }

  return (
    <div className="payment-modal-overlay" role="dialog" aria-modal="true" aria-label="Pay with M-Pesa">
      <div className="payment-modal">
        <button
          className="payment-modal__close"
          type="button"
          aria-label="Close payment"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>

        {/* ── FORM ── */}
        {stage === "form" && (
          <>
            <div className="payment-modal__header">
              <span className="payment-modal__icon"><Smartphone size={22} aria-hidden="true" /></span>
              <div>
                <h2>Pay with M-Pesa</h2>
                <p className="payment-modal__route">
                  {booking.origin} <ArrowRight size={12} aria-hidden="true" /> {booking.destination}
                </p>
              </div>
            </div>

            <div className="payment-modal__summary">
              <span>{booking.passengers} {booking.passengers === 1 ? "passenger" : "passengers"}</span>
              <span className="payment-modal__amount">KES {total.toLocaleString()}</span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <label className="payment-modal__label" htmlFor="mpesa-phone">
                M-Pesa phone number
              </label>
              <Input
                id="mpesa-phone"
                className="payment-modal__input"
                type="tel"
                placeholder="e.g. 0712 345 678"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setPhoneError(""); }}
                autoComplete="tel"
                inputMode="tel"
              />
              {phoneError && (
                <p className="payment-modal__field-error" role="alert">{phoneError}</p>
              )}
              <p className="payment-modal__hint">
                You'll get a prompt on your phone. Enter your M-Pesa PIN to confirm.
              </p>
              <Button className="payment-modal__pay-btn" type="submit" size="lg">
                <Smartphone size={16} aria-hidden="true" /> Send M-Pesa prompt
              </Button>
            </form>
          </>
        )}

        {/* ── PENDING ── */}
        {stage === "pending" && (
          <div className="payment-modal__status">
            <Loader2 className="payment-modal__spinner" size={40} aria-hidden="true" />
            <h2>Waiting for payment</h2>
            <p>Check your phone. Enter your M-Pesa PIN to complete the payment.</p>
            {transactionId && (
              <p className="payment-modal__ref">Ref: {transactionId}</p>
            )}
          </div>
        )}

        {/* ── SUCCESS ── */}
        {stage === "success" && (
          <div className="payment-modal__status payment-modal__status--success">
            <CheckCircle2 className="payment-modal__status-icon" size={48} aria-hidden="true" />
            <h2>Payment confirmed</h2>
            <p>Your Ena Coach ticket is booked.</p>
            {mpesaReceipt && (
              <p className="payment-modal__ref">M-Pesa receipt: <strong>{mpesaReceipt}</strong></p>
            )}
            <Button className="payment-modal__pay-btn" type="button" size="lg" onClick={onClose}>
              Done
            </Button>
          </div>
        )}

        {/* ── FAILED ── */}
        {stage === "failed" && (
          <div className="payment-modal__status payment-modal__status--failed">
            <XCircle className="payment-modal__status-icon" size={48} aria-hidden="true" />
            <h2>Payment not completed</h2>
            <p>{errorMessage}</p>
            <Button
              className="payment-modal__pay-btn"
              type="button"
              size="lg"
              variant="outline"
              onClick={() => { setStage("form"); setErrorMessage(""); }}
            >
              Try again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
