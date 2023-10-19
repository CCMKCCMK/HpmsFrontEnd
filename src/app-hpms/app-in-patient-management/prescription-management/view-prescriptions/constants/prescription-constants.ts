export const PrescriptionConstants = {
  action: {
    edit: 'edit',
    delete: 'delete',
    print: 'print'
  },
  message: {
    confirmation: {
      deleteHeader: 'Delete Prescription',
      deleteMessage: ' Are you sure to delete prescription !'
    },
    success: {
      savedMessage: 'Prescription Saved Successfully',
      deleteMessage: 'Prescription deleted successfully'
    },
    error: {
      saveError: 'Unable to save prescription details',
      listError: 'No prescription details found',
      deleteError: 'Unable to delete prescription',
      noRecords: 'No Records Found',
      patientLoadError: 'unable to fetch drop down list',
      allDrugsError: 'unable to fetch drop down list',
      alreadyAdded: 'Medicine Already Added in the Prescription.',
      inValidQuantity: 'Invalid quantity,please add at leat one medicine.',
      inValidFrequency: 'Invalid frequency,please choose frequency.',
      selectDoctor: 'Please select doctor'
    }
  }
};
