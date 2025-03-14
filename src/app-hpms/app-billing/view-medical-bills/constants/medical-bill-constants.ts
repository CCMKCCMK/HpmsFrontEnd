export const MedicalBillConstants = {
  action: {
    edit: 'edit',
    delete: 'delete',
    print: 'print'
  },
  message: {
    confirmation: {
      deletHeader: 'Delete Invoice',
      deleteMessage: ' Are you sure to delete Invoice !'
    },
    success: {
      savedMessage: 'Invoice Saved Successfully',
      deleteMessage: 'Invoice deleted successfully'
    },
    error: {
      saveError: 'Unable to save invoice details',
      listError: 'Unable to load invoice details',
      deleteError: 'Unable to delete Invoice',
      allDrugsError: 'No item details found',
      noRecordsFound: 'No records found',
      alreadyAdded: 'Item Already Added in the Bill.',
      inValidQuantity: 'Invalid quantity,please add at leat one item.',
      inValidBatch: 'Invalid Batch No,please enter valid batch number.'
    }
  }
};
