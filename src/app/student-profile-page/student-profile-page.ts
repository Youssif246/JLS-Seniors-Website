import { Component } from '@angular/core';
import { StudentsData } from '../students-data';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { Loader } from '../loader/loader';

@Component({
  selector: 'app-student-profile-page',
  imports: [CommonModule, RouterLink, Loader],
  templateUrl: './student-profile-page.html',
  styleUrl: './student-profile-page.css',
})
export class StudentProfilePage {
  constructor(private route: ActivatedRoute, private students: StudentsData, private cdr: ChangeDetectorRef) { }
  studentImages: any[] = []
  studentData: any
  studentSlug: string = ""
  isLoading: boolean = true

  ngOnInit() {
    this.loadStudentProfile();
  }

  loadStudentProfile(): void {
    this.studentSlug = this.route.snapshot.paramMap.get('slug') || '';
    if (this.students.studentsServiceData.length > 0) {
      this.studentData = this.students.getSpecificStudent(this.studentSlug);
      this.isLoading = false;
      if (this.studentData) {
        this.loadStudentImages();
      }
    } else {
      this.isLoading = true;
      this.students.getStudents().subscribe({
        next: (data: any) => {
          this.students.studentsServiceData = Array.isArray(data) ? data : [];
          this.studentData = this.students.getSpecificStudent(this.studentSlug);
          this.isLoading = false;
          if (this.studentData) {
            this.loadStudentImages();
          }
          this.cdr.detectChanges();
        },
        error: () => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  loadStudentImages(): void {
    this.students.getStudentImages(this.studentSlug).subscribe({
      next: (response: any) => {
        this.studentImages = response?.resources || [];
        this.cdr.detectChanges();
      },
      error: () => {
        this.studentImages = [];
        this.cdr.detectChanges();
      }
    });
  }

  getImageUrl(image: any) {
    return `https://res.cloudinary.com/dievut6ka/image/upload/${image.public_id}.${image.format}`;
  }
}
