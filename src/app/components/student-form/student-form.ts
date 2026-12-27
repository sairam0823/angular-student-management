import { Component, OnChanges, inject, input, output } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

// Like "required" and "minlength", but spaces at the ends do not count.
function minText(length: number) {
  return (control: AbstractControl): ValidationErrors | null =>
    String(control.value ?? '').trim().length >= length ? null : { minText: true };
}

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
})
export class StudentForm implements OnChanges {
  private service = inject(StudentService);
  private fb = inject(FormBuilder);

  // The record being edited, or null when adding a new one.
  student = input<Student | null>(null);
  saved = output<string>();
  cancelled = output<void>();
  error = '';

  form = this.fb.group({
    fullName: ['', [minText(2)]],
    email: ['', [Validators.required, Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/)]],
    course: ['', [minText(1)]],
    age: [null as number | null, [Validators.required, Validators.min(16), Validators.max(100), Validators.pattern(/^\d+$/)]],
  });

  // Runs whenever the parent selects a different record.
  ngOnChanges(): void {
    this.error = '';
    const s = this.student();
    this.form.reset(s ?? {});
  }

  invalid(name: 'fullName' | 'email' | 'course' | 'age'): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  submit(): void {
    this.error = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const data = {
      fullName: v.fullName!.trim(),
      email: v.email!.trim(),
      course: v.course!.trim(),
      age: Number(v.age),
    };
    const editing = this.student();
    if (this.service.emailExists(data.email, editing?.id)) {
      this.error = 'Another student already uses this email.';
      return;
    }
    if (editing) {
      if (!this.service.update({ ...data, id: editing.id })) {
        this.error = 'This student no longer exists.';
        return;
      }
      this.saved.emit('Student updated.');
    } else {
      this.service.add(data);
      this.form.reset();
      this.saved.emit('Student added.');
    }
  }
}
