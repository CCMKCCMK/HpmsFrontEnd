export const PurchaseReceiptMasterConstant = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deleteHeader: 'Delete Purchase receipt',
      message: ' Are you sure to delete purchase receipt ?'
    },
    success: {
      save: 'Purchase receipt saved successfully',
      deleteSuccessFull: 'Purchase receipt deleted successfully',
      moveMedicine: 'Item moved from Purchase receipt to pharmacy'
    },
    error: {
      saveError: 'Unable to save purchase receipt',
      deleteError: 'Unable to delete purchase receipt',
      allFetchError: 'No purchase receipt found',
      allDetailsFetchError: 'No purchase receipt details found',
      alreadyAdded: 'Item Already Added.',
      errorMoveMedicine: 'Unable to move item to pharmacy,please try again later',
      invalidMovedQuantity: 'Item quantity must be greater than 0',
      excessMovedQuantity: 'Item quantity must be less than available quantity : ',
      invalidRackNumber: 'Please enter rack number'
    }
  }
};
