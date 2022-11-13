export const MedicalTestConstants = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deleteHeader: 'Delete Medical Test',
      deleteMessage: ' Are you sure to delete Medical Test!',
      deleteLabTaxMessage: ' Are you sure to delete tax associated with durg !'
    },
    success: {
      savedMessage: 'Medical Test Saved Successfully',
      deleteMessage: 'Medical Test deleted successfully',
      labTaxSavedMessage: 'Tax Associated with Test Saved Successfully',
      labTaxDeleteMessage: 'Tax Associated with Test deleted successfully'
    },
    error: {
      saveError: 'Unable to save medical test details',
      listError: 'No medical test details found',
      deleteError: 'Unable to delete medical test',
      labTaxDeleteError: 'Unable to delete tax',
      selectLabTaxError: 'Please select tax',
      alreaydLabTaxMappedError: 'Selected tax already mapped'
    }
  }
};
