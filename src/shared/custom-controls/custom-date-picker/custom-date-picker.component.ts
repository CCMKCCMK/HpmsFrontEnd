import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ElementRef, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';

@Component({
  selector: 'hpms-custom-date-picker',
  templateUrl: './custom-date-picker.component.html',
  styleUrls: ['./custom-date-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomDatePickerComponent),
      multi: true
    }
  ]
})
export class CustomDatePickerComponent implements OnInit, ControlValueAccessor {
  @Input() isRequired: boolean = false;
  @Input() rowIndex!: number;

  @Input() set selectedDate(value: any) {
    if (!value || value === this._lastEmittedEst) return;
    this._internalDate = this.toNativeDate(value);
  }

  @Input() min: any;
  @Input() max: any;
  @Input() placeholder!: string;
  @Input() disableDate!: boolean;
  @Input() alloWTimeStamp: boolean = true;

  @Output() dateChange = new EventEmitter<string>();
  @Output() rowIndexDateChange = new EventEmitter<{ rowIndex: number; value: string }>();

  @ViewChild('visibleInput') visibleInputRef!: ElementRef<HTMLInputElement>;

  _internalDate: Date | null = null;
  displayIstDate: string = '';
  isDisabled: boolean = false;

  private _lastEmittedEst: string = '';
  private onChange: (val: any) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private appSettingsService: AppSettingsService) {}

  ngOnInit(): void {
    this.initDefaultConfig();
  }

  // ─── ControlValueAccessor Implementation ──────────────────────────────────────

  writeValue(value: any): void {
    if (value !== undefined && value !== null) {
      this._internalDate = this.toNativeDate(value);
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  // ─── Reposition popup to align below the visible input ───────────────────────

  repositionPicker(): void {
    setTimeout(() => {
      const anchor = this.visibleInputRef?.nativeElement;
      const popup = document.querySelector('owl-date-time-container') as HTMLElement;
      if (!anchor || !popup) return;

      const rect = anchor.getBoundingClientRect();
      popup.style.position = 'fixed';
      popup.style.top = `${rect.bottom + 4}px`;
      popup.style.left = `${rect.left}px`;
    });
  }

  // ─── Date change from picker ──────────────────────────────────────────────────

  onDateTimeChange(event: any): void {
    this._internalDate = event?.value ?? this._internalDate;
    if (!this._internalDate) return;

    const estString = this.toEstString(this._internalDate);
    this._lastEmittedEst = estString;
    this.displayIstDate = this.toIstString(this._internalDate);

    this.onChange(estString);
    this.onTouched();
    this.dateChange.emit(estString);
    this.rowIndexDateChange.emit({ rowIndex: this.rowIndex, value: estString });
  }

  // ─── Format helpers ───────────────────────────────────────────────────────────

  private toNativeDate(value: any): Date | null {
    if (!value) return null;
    if (value instanceof Date) {
      this.displayIstDate = this.toIstString(value);
      return value;
    }
    const str = `${value}`;
    const date = this.isIstDateFormat(this.dateFormat) ? this.parseDdMmYyyy(str) : new Date(str);

    if (isNaN(date?.getTime())) return null;
    this.displayIstDate = this.toIstString(date);
    return date;
  }

  /** Native Date → "MM/DD/yyyy"  (EST — emitted on save) */
  private toEstString(d: Date): string {
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${mm}/${dd}/${d.getFullYear()}`;
  }

  /** Native Date → "DD/MM/yyyy"  (IST — shown in visible input) */
  private toIstString(d: Date): string {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}/${d.getFullYear()}`;
  }

  /** Parse "DD/MM/yyyy" without timezone shift */
  private parseDdMmYyyy(str: string): Date {
    const p = str.split('/');
    return p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]) : new Date(str);
  }

  // ─── App-settings helpers ─────────────────────────────────────────────────────

  get dateFormat(): string {
    return this.appSettingsService?.applicationSettings?.datePcikerDateFormat ?? '';
  }

  private isIstDateFormat(fmt: string): boolean {
    return !!fmt && fmt.toUpperCase().startsWith('DD');
  }

  private initDefaultConfig(): void {
    if (!this.appSettingsService?.applicationSettings?.datePcikerDateFormat) {
      this.appSettingsService.initApplicationSettings().subscribe(() => this.refreshDisplayDate());
      return;
    }
    this.refreshDisplayDate();
  }

  private refreshDisplayDate(): void {
    if (this._internalDate) {
      this.displayIstDate = this.toIstString(this._internalDate);
    }
  }
}
