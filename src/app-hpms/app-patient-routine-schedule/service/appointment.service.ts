import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
@Injectable()
export class AppointmentService {
  scheduleAppointment(data: any) {
    // return this.http.post('https://localhost:5001/api/appointments', data);
  }

  getAppointments(): Observable<any> {
    return of([]);
    // return this.http.get<any[]>('https://localhost:5001/api/appointments');
  }
}
