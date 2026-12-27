import { Component, inject } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';
import { StudentForm } from '../student-form/student-form';
import { StudentList } from '../student-list/student-list';

// Parent page: connects the form, the search box and the list.
@Component({
  selector: 'app-students',
  imports: [StudentForm, StudentList],
  template: `
    @if (message) { <p class="success" role="status">{{ message }}</p> }

    <app-student-form [student]="selected" (saved)="onSaved($event)" (cancelled)="selected = null" />

    <section class="card">
      <h2>Students</h2>
      <label>Search
        <input #box placeholder="Name, email or course" [value]="term" (input)="onSearch(box.value)" />
      </label>
      <app-student-list [students]="students" (edit)="onEdit($event)" (remove)="onDelete($event)" />
    </section>
  `,
})
export class Students {
  private service = inject(StudentService);
  students = this.service.getAll();
  selected: Student | null = null;
  term = '';
  message = '';

  refresh(): void {
    this.students = this.service.search(this.term);
  }

  onSearch(value: string): void {
    this.term = value;
    this.refresh();
  }

  onEdit(student: Student): void {
    this.message = '';
    this.selected = { ...student };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onSaved(message: string): void {
    this.message = message;
    this.selected = null;
    this.refresh();
  }

  onDelete(student: Student): void {
    if (!confirm(`Delete ${student.fullName}?`)) return;
    this.message = this.service.delete(student.id) ? 'Student deleted.' : 'Student not found.';
    if (this.selected?.id === student.id) this.selected = null;
    this.refresh();
  }
}
