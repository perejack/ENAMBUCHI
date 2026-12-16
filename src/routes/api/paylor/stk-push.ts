import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { initiateStkPush } from "../../../lib/paylor-api";

const StkPushInput = z.object({
  phone: z.string().min(9, "Enter a valid phone number"),
  amount: z.number().positive("Amount must be positive"),
  reference: z.string().min(1, "Reference is required"),
  description: z.string().optional(),
});

export type StkPushInput = z.infer<typeof StkPushInput>;

export const stkPushFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => StkPushInput.parse(data))
  .handler(async ({ data }) => {
    const result = await initiateStkPush({
      phone: data.phone,
      amount: data.amount,
      reference: data.reference,
      description: data.description,
    });
    return result;
  });
