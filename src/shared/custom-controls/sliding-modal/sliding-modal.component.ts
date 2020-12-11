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
    this.opened = false;
    this.openModel(value);
  }
  opened = false;

  @Output() onModalClose = new EventEmitter();
  constructor() {}

  ngOnInit() {}
  openModel(value: boolean) {
    setTimeout(() => {
      this.opened = value;
    }, 500);
  }
  close() {
    this.opened = false;
    this.onModalClose.emit({ id: this.modalId, closed: this.opened });
  }
}
