export const PatientRegistrationConstants = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deletePatientRegistrationHeader: 'Delete Patient',
      deletePatientRegistrationMessage: ' Are you sure to delete patient registration!'
    },
    success: {
      deletePatientRegistrationMessage: 'Patient registration deleted successfully',
      PatientRegistrationMessage: 'Patient Registered Successfully'
    },
    error: {
      loadPatientRegistrationError: 'No patient list found',
      deletePatientRegistrationError: 'Unable delete patient registration',
      savePatientRegistrationError: 'Unable to register patient'
    }
  }
};
export enum PatientManagementActions {
  Details,
  Booking,
  History
}
