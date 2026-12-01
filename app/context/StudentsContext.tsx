'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { SkillType, StudentType } from '../types/StudentType';

export type StudentShort = Omit<StudentType, 'skills'>;

export interface SkillResponse {
  student: Pick<StudentType, 'id' | 'firstName' | 'lastName'>;
  skill: SkillType;
}

interface StudentsContextType {
  students: StudentShort[];
  loading: boolean;
  getStudent: (id: string) => Promise<StudentType | null>;
  getSkill: (id: string, skillId: string) => Promise<SkillResponse | null>;
}

const StudentsContext = createContext<StudentsContextType | null>(null);

async function request<T>(url: string): Promise<T | null> {
  const res = await fetch(url);
  if (!res.ok) return null;
  return res.json();
}

const getStudent = (id: string) => request<StudentType>(`/api/students/${id}`);
const getSkill = (id: string, skillId: string) =>
  request<SkillResponse>(`/api/students/${id}/skills/${skillId}`);

export function StudentsProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<StudentShort[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request<StudentShort[]>('/api/students').then((data) => {
      setStudents(data ?? []);
      setLoading(false);
    });
  }, []);

  return (
    <StudentsContext.Provider value={{ students, loading, getStudent, getSkill }}>
      {children}
    </StudentsContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentsContext);
  if (!context) throw new Error('useStudents must be used inside StudentsProvider');
  return context;
}
