export const PrescriptionManagementConstants = {
  module: {
    drugDosage: 'drugDosage',
    drugFrequency: 'drugFrequency',
    disease: 'disease',
    billTypeEntity: 'billTypeEntity'
  },
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      drugFrequencyDeleteHeader: 'Delete Drug Frequency',
      drugFrequencyMessage: ' Are you sure to delete drug frequency ?',
      drugDosageDeleteHeader: 'Delete Drug Dosage',
      drugDosageMessage: ' Are you sure to delete drug dosage ?',
      diseaseDeleteHeader: 'Delete Role',
      diseaseMessage: ' Are you sure to delete role ?'
    },
    success: {
      drugDosageDeleteSuccessFull: 'Drug Dosage deleted successfully',
      drugFrequencyDeleteSuccessFull: 'Drug Frequency deleted successfully',
      saveDrugDosage: 'Drug Dosage Saved Successfully',
      saveDrugFrequency: 'Drug Frequency details saved successfully'
    },
    error: {
      drugDosageDeleteError: 'Unable to delete drug dosage',
      drugFrequencyDeleteError: 'Unable to delete drug frequency',
      allDrugDosagesFetchError: 'No drug dosages found',
      allDrugFrequencysFetchError: 'No drug frequency found',
      gridSettingsError: 'unable to load grid settings',
      saveDrugDosageError: 'Unable to save drug dosage details',
      saveDrugFrequencyError: 'Unable to save drug frequency details'
    }
  }
};
