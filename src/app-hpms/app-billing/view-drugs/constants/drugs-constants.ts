export const DrugsConstants = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deleteDrugHeader: 'Delete item',
      deleteDrugMessage: ' Are you sure to delete item!',
      deleteDrugTaxHeader: 'Delete Tax',
      deleteDrugTaxMessage: ' Are you sure to delete tax associated with item !'
    },
    success: {
      drugsSavedMessage: 'Item Saved Successfully',
      drugDeleteMessage: 'Item deleted successfully',
      drugTaxSavedMessage: 'Tax Associated with Item Saved Successfully',
      drugTaxDeleteMessage: 'Tax Associated with Item deleted successfully'
    },
    error: {
      drugsSaveError: 'Unable to save item details',
      drugTaxSaveError: 'Unable to save tax details',
      drugListError: 'No drug details found',
      drugDeleteError: 'Unable to delete item',
      drugTaxDeleteError: 'Unable to delete tax',
      selectDrugTaxError: 'Please select tax',
      alreaydDrugTaxMappedError: 'Selected tax already mapped',
      selectDrugDosageError: 'Please select item dosage',
      validationError: 'Invalid Item'
    }
  }
};
