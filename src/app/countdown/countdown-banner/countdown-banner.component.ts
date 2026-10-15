import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CountdownService } from '../countdown.service';

@Component({
  selector: 'app-countdown-banner',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './countdown-banner.component.html',
  styleUrl: './countdown-banner.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownBannerComponent {
  protected readonly countdown = inject(CountdownService);

  protected readonly days = this.countdown.daysFormatted;
  protected readonly hours = this.countdown.hoursFormatted;
  protected readonly minutes = this.countdown.minutesFormatted;
  protected readonly seconds = this.countdown.secondsFormatted;
  protected readonly isCompleted = this.countdown.effectiveCompleted;
  protected readonly config = this.countdown.config;
}
