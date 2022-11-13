export const BookingConstants = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deletePatientBookingHeader: 'Delete Patient Booking',
      deletePatientBookingMessage: ' Are you sure to delete patient booking!'
    },
    success: {
      deletePatientBookingMessage: 'Patient booking deleted successfully',
      patientBookingMessage: 'Patient booking successfull',
      patientBookingStatusMessage: 'Patient booking status updated successfull'
    },
    error: {
      loadPatientBookingError: 'No patient list found',
      loadPatientBookingCalenderError: 'No patient list found in calender view',
      deletePatientBookingError: 'Unable delete patient registration',
      savePatientBookingError: 'Unable to book appointment',
      patientBookingStatusError: 'Unable to update patient booking'
    }
  }
};
