import axios from "axios";
import { IWorkRecord, IWorkType } from "@/types";
import { WorkRecordFormData } from "@/utils/validation";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function fetchWorkRecords(): Promise<IWorkRecord[]> {
  try {
    const response = await api.get("/records");
    return response.data;
  } catch (error) {
    console.error("Error: Get All Records", error);
    throw new Error("Error: Get All Records");
  }
}

export async function createWorkRecord(
  data: WorkRecordFormData,
): Promise<IWorkRecord> {
  try {
    const response = await api.post("/records", data);
    return response.data;
  } catch (error) {
    console.error("Error: Create Record", error);
    throw new Error("Error: Create Record");
  }
}

export async function updateWorkRecord(
  id: string,
  data: WorkRecordFormData,
): Promise<IWorkRecord> {
  try {
    const response = await api.put(`/records/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error: Update Record", error);
    throw new Error("Error: Update Record");
  }
}

export async function deleteWorkRecord(id: string): Promise<void> {
  try {
    await api.delete(`/records/${id}`);
  } catch (error) {
    console.error("Error: Delete Record", error);
    throw new Error("Error: Delete Record");
  }
}

export async function fetchWorkTypes(): Promise<IWorkType[]> {
  try {
    const response = await api.get("/work-types");
    return response.data;
  } catch (error) {
    console.error("Error: Get Work Types", error);
    throw new Error("Error: Get Work Types");
  }
}

export async function fetchWorkRecordById(id: string): Promise<IWorkRecord> {
  try {
    const response = await api.get(`/records/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error: Get Record By Id", error);
    throw new Error("Error: Get Record By Id");
  }
}
