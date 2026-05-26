"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { workRecordSchema, WorkRecordFormData } from "@/utils/validation";
import { IWorkType } from "@/types";

interface Props {
  onSubmit: (data: WorkRecordFormData) => void;
  workTypes: IWorkType[];
  initialData?: WorkRecordFormData;
  isEditing?: boolean;
}

export default function WorkRecordForm({
  onSubmit,
  workTypes,
  initialData,
  isEditing,
}: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<WorkRecordFormData>({
    resolver: zodResolver(workRecordSchema),
    defaultValues: initialData || {
      date: new Date().toISOString().split("T")[0],
      unit: "",
    },
  });

  const handleWorkTypeSelect = (name: string) => {
    setValue("workType", name);
    const wt = workTypes.find((w) => w.name === name);
    if (wt) setValue("unit", wt.unit);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5">
      <h2 className="text-xl font-semibold">
        {isEditing ? "Редактировать запись" : "Новая запись"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Дата выполнения
          </label>
          <input type="date" {...register("date")} className="input-field" />
          {errors.date && (
            <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Вид работ
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              {...register("workType")}
              placeholder="Например, кладка стен"
              className="input-field flex-1"
            />
            <select
              onChange={(e) => handleWorkTypeSelect(e.target.value)}
              value=""
              className="input-field w-1/3"
            >
              <option value="">Справочник</option>
              {workTypes.map((wt) => (
                <option key={wt.id} value={wt.name}>
                  {wt.name}
                </option>
              ))}
            </select>
          </div>
          {errors.workType && (
            <p className="text-red-500 text-xs mt-1">
              {errors.workType.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Объём
          </label>
          <input
            type="number"
            step="any"
            {...register("quantity", { valueAsNumber: true })}
            className="input-field"
            placeholder="0.00"
          />
          {errors.quantity && (
            <p className="text-red-500 text-xs mt-1">
              {errors.quantity.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Ед. изм.
          </label>
          <input
            type="text"
            {...register("unit")}
            placeholder="м³, м², кг..."
            className="input-field"
          />
          {errors.unit && (
            <p className="text-red-500 text-xs mt-1">{errors.unit.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600">
            ФИО исполнителя
          </label>
          <input
            type="text"
            {...register("performer")}
            placeholder="Иванов И.И."
            className="input-field"
          />
          {errors.performer && (
            <p className="text-red-500 text-xs mt-1">
              {errors.performer.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="btn-primary w-full md:w-auto cursor-pointer"
      >
        {isEditing ? "Сохранить изменения" : "Добавить запись"}
      </button>
    </form>
  );
}
