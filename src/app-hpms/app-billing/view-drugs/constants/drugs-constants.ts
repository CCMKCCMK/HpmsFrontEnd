export const DrugsConstants = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deleteDrugHeader: 'Delete Drug',
      deleteDrugMessage: ' Are you sure to delete drug!',
      deleteDrugTaxHeader: 'Delete Tax',
      deleteDrugTaxMessage: ' Are you sure to delete tax associated with durg !'
    },
    success: {
      drugsSavedMessage: 'Drug Saved Successfully',
      drugDeleteMessage: 'Drug deleted successfully',
      drugTaxSavedMessage: 'Tax Associated with Durg Saved Successfully',
      drugTaxDeleteMessage: 'Tax Associated with Durg deleted successfully'
    },
    error: {
      drugsSaveError: 'Unable to save drug details',
      drugTaxSaveError: 'Unable to save tax details',
      drugListError: 'No drug details found',
      drugDeleteError: 'Unable to delete drug',
      drugTaxDeleteError: 'Unable to delete tax',
      selectDrugTaxError: 'Please select tax',
      alreaydDrugTaxMappedError: 'Selected tax already mapped',
      selectDrugDosageError: 'Please select drug dosage',
      validationError: 'Invalid Item'
    }
  }
};
