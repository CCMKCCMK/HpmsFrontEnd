export interface ChangePassword {
  loginId: number;
  loginEmailId?: string;
  password: string;
  newPassword: string;
  confirmPassword: string;
}
