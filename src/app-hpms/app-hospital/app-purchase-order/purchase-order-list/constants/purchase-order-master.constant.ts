export const PurchaseOrderMasterConstant = {
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      deleteHeader: 'Delete Purchase Order',
      message: ' Are you sure to delete purchase order ?'
    },
    success: {
      save: 'Purchase Order saved successfully',
      deleteSuccessFull: 'Purchase Order deleted successfully',
      moveMedicine: 'Medicine moved from Purchase Order to pharmacy'
    },
    error: {
      saveError: 'Unable to save purchase order',
      deleteError: 'Unable to delete purchase order',
      allFetchError: 'No purchase order found',
      allDetailsFetchError: 'No purchase order details found',
      alreadyAdded: 'Medicine Already Added.',
      errorMoveMedicine: 'Unable to move medicine to pharmacy,please try again later',
      invalidMovedQuantity: 'Medicine quantity must be greater than 0',
      invalidRackNumber: 'Please enter rack number'
    }
  }
};
