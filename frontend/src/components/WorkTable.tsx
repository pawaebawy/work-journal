"use client";

import { useState } from "react";
import Link from "next/link";
import { IWorkRecord } from "@/types";

interface IWorkTableProps {
  records: IWorkRecord[];
  onDelete: (id: string) => void;
}

export default function WorkTable({ records, onDelete }: IWorkTableProps) {
  const [sortAsc, setSortAsc] = useState(true);

  const sortedRecords = [...records].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();

    return sortAsc ? dateA - dateB : dateB - dateA;
  });

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th
                className="px-4 py-3 text-left text-gray-500 font-medium cursor-pointer select-none hover:text-gray-700"
                onClick={() => setSortAsc(!sortAsc)}
              >
                Дата {sortAsc ? "↑" : "↓"}
              </th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium">
                Вид работ
              </th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium">
                Объём
              </th>
              <th className="px-4 py-3 text-left text-gray-500 font-medium">
                Исполнитель
              </th>
              <th className="px-4 py-3 text-right text-gray-500 font-medium">
                Действия
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedRecords.map((record) => (
              <tr
                key={record.id}
                className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors"
              >
                <td className="px-4 py-3 font-medium">{record.date}</td>
                <td className="px-4 py-3">{record.workType}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full text-xs font-medium">
                    {record.quantity} {record.unit}
                  </span>
                </td>
                <td className="px-4 py-3">{record.performer}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/edit/${record.id}`}
                      className="text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                      Изменить
                    </Link>
                    <button
                      onClick={() => onDelete(record.id)}
                      className="text-red-500 hover:text-red-700 font-medium cursor-pointer"
                    >
                      Удалить
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {sortedRecords.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  Записей пока нет
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
