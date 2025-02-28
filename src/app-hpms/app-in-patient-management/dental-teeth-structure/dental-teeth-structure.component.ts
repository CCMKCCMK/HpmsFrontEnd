import { Component, Input, OnInit, Renderer2 } from '@angular/core';
import { DentalPatientTeethExaminationService } from '../Services/dental-patient-teeth-examination.service';

@Component({
  selector: 'hpms-dental-teeth-structure',
  templateUrl: './dental-teeth-structure.component.html',
  styleUrls: ['./dental-teeth-structure.component.scss']
})
export class DentalTeethStructureComponent implements OnInit {
  @Input() set patientId(value: number) {
    this._patientId = value;
  }
  private _patientId: number;
  constructor(private renderer: Renderer2, private dentalPatientTeethExaminationService: DentalPatientTeethExaminationService) {}

  ngOnInit(): void {}
  mouseLeave($event: any) {
    this.renderer.setStyle($event?.target, 'fill', '#ffff');
  }
  mouseEnter($event: any) {
    this.renderer.setStyle($event?.target, 'fill', 'red');
  }
}
