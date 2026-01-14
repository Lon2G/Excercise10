import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LunarCalendarService } from '../../services/lunar-calendar.service';
import { LunarDate } from '../../interfaces/lunar-date.interface';

@Component({
  selector: 'app-lunar-converter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lunar-converter.component.html',
  styleUrl: './lunar-converter.component.css',
})
export class LunarConverterComponent {
  // Data arrays for dropdowns
  days: string[] = [];
  months: string[] = [];
  years: string[] = [];

  // Selected values
  selectedDay: string = '15';
  selectedMonth: string = '5';
  selectedYear: string = '1986';

  // Result
  lunarResult: LunarDate | null = null;
  showResult: boolean = false;

  constructor(private lunarService: LunarCalendarService) {
    this.initializeData();
  }

  /**
   * Initialize dropdown data
   */
  private initializeData(): void {
    // Initialize days (1-31)
    for (let i = 1; i <= 31; i++) {
      this.days.push(i.toString());
    }

    // Initialize months (1-12)
    for (let i = 1; i <= 12; i++) {
      this.months.push(i.toString());
    }

    // Initialize years (1900-2100)
    for (let i = 1900; i <= 2100; i++) {
      this.years.push(i.toString());
    }
  }

  /**
   * Convert solar date to lunar date
   */
  convertToLunar(): void {
    const day = parseInt(this.selectedDay);
    const month = parseInt(this.selectedMonth);
    const year = parseInt(this.selectedYear);

    // Validate date
    if (!this.lunarService.isValidDate(day, month, year)) {
      alert('Ngày không hợp lệ! Vui lòng chọn lại.');
      this.showResult = false;
      return;
    }

    // Convert using service
    this.lunarResult = this.lunarService.convertSolarToLunar({
      day,
      month,
      year,
    });

    this.showResult = this.lunarResult !== null;
  }
}
