import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CountdownService } from '../countdown.service';

@Component({
  selector: 'app-countdown-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './countdown-page.component.html',
  styleUrl: './countdown-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownPageComponent implements OnInit {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  protected readonly countdown = inject(CountdownService);

  // Expose signals from service
  protected readonly days = this.countdown.daysFormatted;
  protected readonly hours = this.countdown.hoursFormatted;
  protected readonly minutes = this.countdown.minutesFormatted;
  protected readonly seconds = this.countdown.secondsFormatted;
  protected readonly isCompleted = this.countdown.effectiveCompleted;
  protected readonly progressPercent = this.countdown.progressPercent;
  protected readonly config = this.countdown.config;

  // Real featured senior memories photos
  protected readonly featuredMemories = [
    {
      imageSrc: 'seniors-street-group.jpg',
      tag: 'Batch of 2027',
      title: 'Unbreakable Bonds'
    },
    {
      imageSrc: 'https://res.cloudinary.com/dievut6ka/image/upload/v1780592519/copy_of_c5a7c2ec-8422-47b0-821a-f0bb590b2faf_yvnfkv.jpg',
      tag: 'Class of 2027',
      title: 'Our Journey Together'
    },
    {
      imageSrc: 'https://res.cloudinary.com/dievut6ka/image/upload/WhatsApp_Image_2026-05-23_at_8.55.55_PM_1_vbb6yu.jpg',
      tag: 'Forever United',
      title: 'Moments That Define Us'
    }
  ];

  ngOnInit(): void {
    // Ensure preview is always disabled so celebration only triggers at the exact final moment
    this.countdown.setPreviewCompleted(false);

    this.titleService.setTitle('The Final Countdown | JLS Seniors 2027');
    this.metaService.updateTag({
      name: 'description',
      content:
        'Count down continuously to the final examination day of the Egyptian Thanaweya Amma 2027 with JLS Seniors. The countdown to graduation begins.',
    });
    this.metaService.updateTag({
      property: 'og:title',
      content: 'The Final Countdown | JLS Seniors 2027',
    });
    this.metaService.updateTag({
      property: 'og:description',
      content:
        'Witness the final countdown to Egyptian Thanaweya Amma 2027 with the JLS Class of 2027.',
    });
  }
}
