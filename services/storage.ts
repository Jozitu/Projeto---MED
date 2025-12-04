import { Medication } from '../types';

const STORAGE_KEY = 'medilembre_data_v1';

export const MedicationService = {
  getAll: (): Medication[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Erro ao ler dados", e);
      return [];
    }
  },

  add: (medication: Medication): void => {
    const current = MedicationService.getAll();
    const updated = [...current, medication];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  delete: (id: string): void => {
    const current = MedicationService.getAll();
    const updated = current.filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
};
