import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'hpms-scheduler-appointment-form',
  templateUrl: './scheduler-appointment-form.component.html',
  styleUrls: ['./scheduler-appointment-form.component.scss']
})
export class SchedulerAppointmentFormComponent {
  // appointmentForm: FormGroup;
  // recurrenceOptions = ['None', 'Weekly', 'Biweekly', 'Monthly', 'Custom'];
  // constructor(private fb: FormBuilder) {
  //   this.appointmentForm = this.fb.group({
  //     date: [''],
  //     time: [''],
  //     recurrence: ['None'],
  //     interval: [1],
  //     untilDate: [''],
  //     customRecurrence: ['']
  //   });
  // }
  // onSubmit() {
  //   console.log(this.appointmentForm.value);
  // }
  // showCustom(): boolean {
  //   return this.appointmentForm.get('recurrence')?.value === 'Custom';
  // }
}
