import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getTransactionStatus } from "../../../lib/paylor-api";

const StatusInput = z.object({
  transactionId: z.string().min(1, "Transaction ID is required"),
});

export const getPaymentStatusFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => StatusInput.parse(data))
  .handler(async ({ data }) => {
    const result = await getTransactionStatus(data.transactionId);
    return result;
  });
