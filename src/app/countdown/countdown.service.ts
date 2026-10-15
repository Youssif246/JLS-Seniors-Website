import { Injectable, NgZone, PLATFORM_ID, inject, signal, computed, DestroyRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { COUNTDOWN_CONFIG, CountdownConfig } from './countdown.config';

export interface CountdownTimeRemaining {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
  progressPercent: number;
}

@Injectable({
  providedIn: 'root',
})
export class CountdownService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  readonly config: CountdownConfig = COUNTDOWN_CONFIG;
  readonly targetTimestamp: number = new Date(this.config.targetDateIso).getTime();
  readonly journeyStartTimestamp: number = new Date(this.config.journeyStartDateIso).getTime();

  // Primary reactive signals
  readonly days = signal<number>(0);
  readonly hours = signal<number>(0);
  readonly minutes = signal<number>(0);
  readonly seconds = signal<number>(0);
  readonly isCompleted = signal<boolean>(false);
  readonly progressPercent = signal<number>(0);

  // Preview override for testing the Zero Moment / Completion State
  readonly previewCompleted = signal<boolean>(false);

  // Formatted padded strings for display
  readonly daysFormatted = computed(() => this.formatDigit(this.days()));
  readonly hoursFormatted = computed(() => this.formatDigit(this.hours(), 2));
  readonly minutesFormatted = computed(() => this.formatDigit(this.minutes(), 2));
  readonly secondsFormatted = computed(() => this.formatDigit(this.seconds(), 2));

  // Effective completion state (actual target reached OR manual preview enabled)
  readonly effectiveCompleted = computed(() => this.isCompleted() || this.previewCompleted());

  private timerId: any = null;
  private isRunning = false;

  constructor() {
    // Initial evaluation
    this.updateRemainingTime();

    // Start timer only in browser
    if (isPlatformBrowser(this.platformId)) {
      this.startTimer();
      this.destroyRef.onDestroy(() => {
        this.stopTimer();
      });

      // Handle visibility changes (e.g. user returns from background tab)
      const handleVisibilityChange = () => {
        if (!document.hidden) {
          this.updateRemainingTime();
        }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
      this.destroyRef.onDestroy(() => {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      });
    }
  }

  /**
   * Toggle or set the preview completed state for instant demonstration
   */
  setPreviewCompleted(value: boolean): void {
    this.previewCompleted.set(value);
  }

  private startTimer(): void {
    if (this.isRunning) return;
    this.isRunning = true;

    // Run the timer OUTSIDE Angular to avoid triggering unnecessary zone-wide change detection every second
    this.ngZone.runOutsideAngular(() => {
      this.timerId = setInterval(() => {
        const remaining = this.calculateRemaining();

        // Update signals inside Angular zone only when values actually change
        this.ngZone.run(() => {
          this.days.set(remaining.days);
          this.hours.set(remaining.hours);
          this.minutes.set(remaining.minutes);
          this.seconds.set(remaining.seconds);
          this.isCompleted.set(remaining.isCompleted);
          this.progressPercent.set(remaining.progressPercent);

          if (remaining.isCompleted) {
            this.stopTimer();
          }
        });
      }, 1000);
    });
  }

  private stopTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isRunning = false;
  }

  /**
   * Calculates the remaining time based on current wall-clock time vs target timestamp.
   * Completely immune to drift, tab sleep, or system clock pauses.
   */
  private calculateRemaining(): CountdownTimeRemaining {
    const now = Date.now();
    const totalMs = this.targetTimestamp - now;

    if (totalMs <= 0) {
      return {
        totalMs: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isCompleted: true,
        progressPercent: 100,
      };
    }

    const totalSeconds = Math.floor(totalMs / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(totalMinutes / 60);
    const hours = totalHours % 24;
    const days = Math.floor(totalHours / 24);

    // Calculate elapsed journey percentage
    const journeyDuration = Math.max(1, this.targetTimestamp - this.journeyStartTimestamp);
    const elapsed = Math.max(0, now - this.journeyStartTimestamp);
    const progressPercent = Math.min(100, Math.max(0, Math.round((elapsed / journeyDuration) * 1000) / 10));

    return {
      totalMs,
      days,
      hours,
      minutes,
      seconds,
      isCompleted: false,
      progressPercent,
    };
  }

  private updateRemainingTime(): void {
    const remaining = this.calculateRemaining();
    this.days.set(remaining.days);
    this.hours.set(remaining.hours);
    this.minutes.set(remaining.minutes);
    this.seconds.set(remaining.seconds);
    this.isCompleted.set(remaining.isCompleted);
    this.progressPercent.set(remaining.progressPercent);
  }

  private formatDigit(val: number, minLength = 2): string {
    return Math.max(0, val).toString().padStart(minLength, '0');
  }
}
