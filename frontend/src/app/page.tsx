"use client";

import { useEffect, useState } from "react";
import { IWorkRecord, IWorkType } from "@/types";
import {
  fetchWorkRecords,
  createWorkRecord,
  deleteWorkRecord,
  fetchWorkTypes,
} from "@/api/index";
import { WorkRecordFormData } from "@/utils/validation";
import WorkTable from "@/components/WorkTable";
import WorkRecordForm from "@/components/WorkRecordForm";

export default function HomePage() {
  const [records, setRecords] = useState<IWorkRecord[]>([]);
  const [workTypes, setWorkTypes] = useState<IWorkType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchWorkRecords(), fetchWorkTypes()]).then(
      ([recordsData, typesData]) => {
        setRecords(recordsData);
        setWorkTypes(typesData);
        setLoading(false);
      },
    );
  }, []);

  const handleCreate = async (data: WorkRecordFormData) => {
    const newRecord = await createWorkRecord(data);
    setRecords((prev) => [...prev, newRecord]);
  };

  const handleDelete = async (id: string) => {
    await deleteWorkRecord(id);
    setRecords((prev) => prev.filter((record) => record.id !== id));
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-500 animate-pulse">
          Загрузка журнала...
        </p>
      </div>
    );

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold text-blue-700">
          Журнал строительных работ
        </h1>
      </div>

      <WorkTable records={records} onDelete={handleDelete} />

      <WorkRecordForm onSubmit={handleCreate} workTypes={workTypes} />
    </main>
  );
}
