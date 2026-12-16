/**
 * Paylor Kenya Local Payments API
 * Docs: https://docs.paylorke.com/local-payments
 * Base URL: https://api.paylorke.com/api/v1/merchants/payments
 */

const PAYLOR_BASE = "https://api.paylorke.com/api/v1/merchants/payments";

const PAYLOR_API_KEY = "pk_8wYHCA2MLOvixvCmchmgYWuSZkPIeljU";
const PAYLOR_CHANNEL_ID = "PAYL-5P57RJ";
const PAYLOR_WEBHOOK_SECRET = "5ddcdb2537df60c41027df5383cd3ef310d499e816d086ac3bebdaa253777ae0";

function getHeaders() {
  return {
    Authorization: `Bearer ${PAYLOR_API_KEY}`,
    "Content-Type": "application/json",
  };
}

export { PAYLOR_WEBHOOK_SECRET };

export type StkPushRequest = {
  phone: string;      // "254712345678"
  amount: number;     // KES
  reference: string;  // unique order ref
  description?: string;
  callbackUrl?: string;
};

export type StkPushResponse = {
  transactionId: string;
  status: "SENT" | string;
};

export async function initiateStkPush(payload: StkPushRequest): Promise<StkPushResponse> {
  const body: Record<string, unknown> = {
    phone: payload.phone,
    amount: payload.amount,
    reference: payload.reference,
    channelId: PAYLOR_CHANNEL_ID,
    description: payload.description ?? "Ena Coach ticket payment",
  };
  if (payload.callbackUrl) body.callbackUrl = payload.callbackUrl;

  const res = await fetch(`${PAYLOR_BASE}/stk-push`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Paylor STK Push failed (${res.status}): ${text}`);
  }
  return res.json() as Promise<StkPushResponse>;
}

export type TransactionStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED"
  | "CONFIRMED"
  | "REQUESTED"
  | "PROCESSING"
  | "SETTLED"
  | string;

export type TransactionRecord = {
  id: string;
  reference: string;
  amount: number;
  status: TransactionStatus;
  provider?: string;
  providerRef?: string;
  mpesaReceipt?: string;
  metadata?: { mpesaReceipt?: string };
};

export async function getTransactionStatus(transactionId: string): Promise<TransactionRecord> {
  const res = await fetch(`${PAYLOR_BASE}/transactions/${transactionId}`, {
    method: "GET",
    headers: getHeaders(),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Paylor transaction query failed (${res.status}): ${text}`);
  }
  return res.json() as Promise<TransactionRecord>;
}
