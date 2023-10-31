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
      moveMedicine: 'Medicine moved from Purchase receipt to pharmacy'
    },
    error: {
      saveError: 'Unable to save purchase receipt',
      deleteError: 'Unable to delete purchase receipt',
      allFetchError: 'No purchase receipt found',
      allDetailsFetchError: 'No purchase receipt details found',
      alreadyAdded: 'Medicine Already Added.',
      errorMoveMedicine: 'Unable to move medicine to pharmacy,please try again later',
      invalidMovedQuantity: 'Medicine quantity must be greater than 0',
      excessMovedQuantity: 'Medicine quantity must be less than available quantity : ',
      invalidRackNumber: 'Please enter rack number'
    }
  }
};
