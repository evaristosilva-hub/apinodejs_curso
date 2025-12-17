import { z } from "zod";

export const productCreateSchema = z.object({
    name: z.string().trim().min(3, 'O nome deve ter ao menos 3 caracteres').max(80, 'O nome deve ter no máximo 80 caracteres'),
    price_cents: z.number().int("O preço deve ser em inteiro").min(100, "O preço minimo é 100").max(1_000_000,"Máximo um milhão"),
    published: z.boolean().default(false),
});