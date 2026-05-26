"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { IWorkRecord, IWorkType } from "@/types";
import {
  fetchWorkRecordById,
  updateWorkRecord,
  fetchWorkTypes,
} from "@/api/index";
import { WorkRecordFormData } from "@/utils/validation";
import WorkRecordForm from "@/components/WorkRecordForm";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [record, setRecord] = useState<IWorkRecord | null>(null);
  const [workTypes, setWorkTypes] = useState<IWorkType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchWorkRecordById(id), fetchWorkTypes()])
      .then(([recordData, typesData]) => {
        setRecord(recordData);
        setWorkTypes(typesData);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (data: WorkRecordFormData) => {
    await updateWorkRecord(id, data);
    router.push("/");
  };

  if (loading) return <p className="p-8 text-gray-500">Загрузка...</p>;
  if (!record) return <p className="p-8 text-red-500">Запись не найдена</p>;

  const initialFormData: WorkRecordFormData = {
    date: record.date,
    workType: record.workType,
    quantity: record.quantity,
    unit: record.unit,
    performer: record.performer,
  };

  return (
    <main className="max-w-2xl mx-auto p-4 md:p-8">
      <button
        onClick={() => router.back()}
        className="text-blue-600 hover:underline mb-4 inline-block cursor-pointer"
      >
        ← Вернуться
      </button>
      <WorkRecordForm
        onSubmit={handleSubmit}
        workTypes={workTypes}
        initialData={initialFormData}
        isEditing={true}
      />
    </main>
  );
}
