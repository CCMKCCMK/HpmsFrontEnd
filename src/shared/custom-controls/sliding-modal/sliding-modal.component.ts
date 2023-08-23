import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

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
  @Input() set displayModal(value: boolean) {
    this._displayModal = false;
    this.openModel(value);
  }
  _displayModal = false;

  @Output() onModalClose = new EventEmitter();
  constructor() {}

  ngOnInit() {}
  openModel(value: boolean) {
    setTimeout(() => {
      this._displayModal = value;
    }, 500);
  }
  get displayModal(): boolean {
    return this._displayModal;
  }
  close() {
    this._displayModal = false;
    this.onModalClose.emit({ id: this.modalId, closed: this._displayModal });
  }
}
