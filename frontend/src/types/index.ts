export interface IWorkRecord {
  id: string;
  date: string;
  workType: string;
  quantity: number;
  unit: string;
  performer: string;
}

export interface IWorkType {
  id: string;
  name: string;
  unit: string;
}
