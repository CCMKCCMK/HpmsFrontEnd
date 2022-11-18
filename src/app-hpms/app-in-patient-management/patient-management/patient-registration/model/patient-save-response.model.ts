import { UserMembershipLogin } from '@shared/models/user-membership-login';

export interface PatientSaveResponse {
  patientId: number;
  userMembershipLogin: UserMembershipLogin;
}
