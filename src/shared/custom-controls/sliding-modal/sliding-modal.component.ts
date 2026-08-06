import { Component, OnInit, Input, Output, EventEmitter, HostListener } from '@angular/core';

@Component({
  selector: 'hpms-sliding-modal',
  templateUrl: './sliding-modal.component.html',
  styleUrls: ['./sliding-modal.component.scss']
})
export class SlidingModalComponent implements OnInit {
  @Input() modalId: string;
  @Input() okText: string;
  @Input() modalTitle: string;
  @Input() cancelText: string;
  @Input() modalSize = '';
  @Input() icon = 'building';
  @Input() subtitle = '';
  @Input() variant: 'primary' | 'info' | 'success' | 'warning' | 'danger' = 'primary';
  @Input() showMaximize = true;

  isMaximized = false;

  @Input() set displayModal(value: boolean) {
    this._displayModal = value;
    if (!value) {
      this.isMaximized = false;
    }
  }
  _displayModal = false;

  @Output() onModalClose = new EventEmitter();
  @Output() onOk = new EventEmitter();

  constructor() { }

  ngOnInit() { }

  @HostListener('document:keydown.escape', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (this._displayModal) {
      this.close();
    }
  }

  openModel(value: boolean) {
    this._displayModal = value;
  }

  get displayModal(): boolean {
    return this._displayModal;
  }

  toggleMaximize() {
    this.isMaximized = !this.isMaximized;
  }

  onOkClick() {
    this.onOk.emit({ id: this.modalId });
    this.close();
  }

  close() {
    this._displayModal = false;
    this.isMaximized = false;
    this.onModalClose.emit({ id: this.modalId, closed: this._displayModal });
  }
}

