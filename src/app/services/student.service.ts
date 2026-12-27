// Put this in src/app/services/student.service.ts
import { Injectable } from '@angular/core';
import { Student } from '../models/student';

// providedIn: 'root' means Angular creates one shared instance
// and injects it into any component that asks for it.
@Injectable({ providedIn: 'root' })
export class StudentService {
  // In-memory data: it is lost when the page is refreshed.
  private students: Student[] = [
    { id: 1, fullName: 'Rahul Sharma', email: 'rahul@example.com', course: 'Java', age: 22 },
    { id: 2, fullName: 'Priya Nair', email: 'priya@example.com', course: 'Angular', age: 21 },
  ];
  private nextId = 3;

  // Email must be unique. ignoreId skips the student being edited.
  emailExists(email: string, ignoreId?: number): boolean {
    const value = email.trim().toLowerCase();
    return this.students.some(s => s.id !== ignoreId && s.email.toLowerCase() === value);
  }

  // Return copies so components cannot change the stored data by accident.
  getAll(): Student[] {
    return this.students.map(s => ({ ...s }));
  }

  add(data: Omit<Student, 'id'>): Student {
    const student: Student = { ...data, id: this.nextId++ };
    this.students.push(student);
    return { ...student };
  }

  // Returns false if no student has this id.
  update(updated: Student): boolean {
    const index = this.students.findIndex(s => s.id === updated.id);
    if (index === -1) return false;
    this.students[index] = { ...updated };
    return true;
  }

  delete(id: number): boolean {
    const before = this.students.length;
    this.students = this.students.filter(s => s.id !== id);
    return this.students.length < before;
  }

  // Filtering builds a new list, so no record is removed.
  search(term: string): Student[] {
    const text = term.trim().toLowerCase();
    return this.getAll().filter(s =>
      [s.fullName, s.email, s.course].some(v => v.toLowerCase().includes(text))
    );
  }
}
