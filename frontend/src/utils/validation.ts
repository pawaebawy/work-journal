import { z } from "zod";

export const workRecordSchema = z.object({
  date: z.string().min(1, "Дата обязательна"),
  workType: z.string().min(1, "Вид работ обязателен"),
  quantity: z
    .number({ invalid_type_error: "Введите число" })
    .positive("Объём должен быть > 0"),
  unit: z.string().min(1, "Единица измерения обязательна"),
  performer: z.string().min(1, "ФИО обязательно"),
});

export type WorkRecordFormData = z.infer<typeof workRecordSchema>;
