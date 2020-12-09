export const AdminConstants = {
  module: {
    user: 'user',
    role: 'role',
    taxMaster: 'taxMaster'
  },
  action: {
    edit: 'edit',
    delete: 'delete'
  },
  message: {
    confirmation: {
      userDeleteHeader: 'Delete User',
      userMessage: ' Are you sure to delete user ?',
      roleDeleteHeader: 'Delete Role',
      roleMessage: ' Are you sure to delete role ?'
    },
    success: {
      roleSuccessFull: 'Role deleted successfully',
      userSuccessFull: 'User deleted successfully',
      diseaseSuccessFull: 'Diagnostics deleted successfully',
      saveDisease: 'Disease Saved Successfully',
      saveRole: 'Role Saved Successfully',
      saveUser: 'User details saved successfully'
    },
    error: {
      roleError: 'Unable to delete role',
      userError: 'Unable to delete user',
      diseaseError: 'Unable to delete diagnostics',
      allRolesFetchError: 'No roles found',
      allUsersFetchError: 'No users found',
      allDiseasesFetchError: 'No diseases found',
      gridSettingsError: 'No grid settings found',
      saveDiseaseError: 'Unable to save disease details',
      saveRoleError: 'Unable to save role details',
      saveUserError: 'Unable to save user details'
    }
  }
};
