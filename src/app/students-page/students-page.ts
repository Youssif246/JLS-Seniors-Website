import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentsData } from '../students-data';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChangeDetectorRef } from "@angular/core";
import { Loader } from '../loader/loader';

@Component({
  standalone: true,
  selector: 'app-students-page',
  imports: [FormsModule, CommonModule, RouterLink, Loader],
  templateUrl: './students-page.html',
  styleUrl: './students-page.css',
})
export class StudentsPage {
  constructor(private studentsData: StudentsData, private cdr: ChangeDetectorRef) { }

  students: any[] = []
  query: string = ''
  isLoading: boolean = true
  hasError: boolean = false

  ngOnInit(): void {
    this.loadStudents()
  }

  loadStudents(): void {
    if (this.studentsData.studentsServiceData.length > 0) {
      this.students = [...this.studentsData.studentsServiceData].sort(() => Math.random() - 0.5)
      this.isLoading = false
      this.hasError = false
      if (this.query.trim()) {
        this.search()
      }
    } else {
      this.isLoading = true
      this.hasError = false
      this.studentsData.getStudents().subscribe({
        next: (data: any) => {
          this.studentsData.studentsServiceData = Array.isArray(data) ? data : []
          this.students = [...this.studentsData.studentsServiceData].sort(() => Math.random() - 0.5)
          this.isLoading = false
          if (this.query.trim()) {
            this.search()
          }
          this.cdr.detectChanges()
        },
        error: () => {
          this.isLoading = false
          this.hasError = true
          this.cdr.detectChanges()
        }
      })
    }
  }
  
  search(): void {
    if (this.isLoading) {
      return
    }
    this.students = this.studentsData.getSearchedStudents(this.query)
  }

  clearSearch(): void {
    this.query = ''
    this.students = [...this.studentsData.studentsServiceData]
  }

}
