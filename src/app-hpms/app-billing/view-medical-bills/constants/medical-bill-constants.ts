export const MedicalBillConstants = {
  action: {
    edit: 'edit',
    delete: 'delete',
    print: 'print'
  },
  message: {
    confirmation: {
      deletHeader: 'Delete Medical Bill',
      deleteMessage: ' Are you sure to delete medical bill !'
    },
    success: {
      savedMessage: 'Medical Bill Saved Successfully',
      deleteMessage: 'Medical Bill deleted successfully'
    },
    error: {
      saveError: 'Unable to medical bill details',
      listError: 'Unable to load medical bill details',
      deleteError: 'Unable to delete medical bill',
      allDrugsError: 'No drug details found',
      noRecordsFound: 'No records found',
      alreadyAdded: 'Medicine Already Added in the Bill.',
      inValidQuantity: 'Invalid quantity,please add at leat one medicine.',
      inValidBatch: 'Invalid Batch No,please enter valid batch number.'
    }
  }
};
