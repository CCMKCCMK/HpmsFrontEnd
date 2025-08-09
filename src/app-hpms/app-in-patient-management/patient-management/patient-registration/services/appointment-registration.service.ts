import { Injectable } from '@angular/core';
import { BookingService } from '../../view-bookings/services/booking.service';
import { PatientRegistration } from '../model/patient-registration.model';
import { PatientBooking } from '../../view-bookings/online-booking/models/patient-booking';
import { BookingStatus } from '@shared/constants/booking-status.enum';
import { concatMap } from 'rxjs/operators';
import { FeildHelperService } from '@shared/services/feild-helper.service';

@Injectable()
export class AppointmentRegistrationService {
  constructor(private bookingService: BookingService, private feildHelperService: FeildHelperService) {}
  bookAppointmentOnRegistration(patientRegistration: PatientRegistration, diagnosisId: number, diagnosisName: string) {
    const appointmentDate = this.feildHelperService.formatDateValue(new Date());
    const bookingDetails: PatientBooking = {
      appointmentdate: appointmentDate,
      bookingid: 0,
      patientid: patientRegistration.patientid,
      bookingstatus: BookingStatus.Confirmed,
      patientName: patientRegistration.patientname,
      consultingfee: 0,
      isInPatient: false,
      createddate: appointmentDate,
      patientPhone: patientRegistration.contact,
      patientToken: '',
      diseaseid: diagnosisId,
      diseasename: diagnosisName,
      generalinstruction: patientRegistration?.mainComplaints
    };
    return this.bookingService.getPatinetToken(appointmentDate).pipe(
      concatMap((tokenNumber: any) => {
        bookingDetails.patientToken = tokenNumber?.toString();
        return this.bookingService.saveAppointment(bookingDetails);
      })
    );
  }
}
