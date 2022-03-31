export interface UserScreenPermission {
  hpspId: number;
  routePath: string;
  screenName?: string;
  userId?: number;
  loginEmailId?: string;
  readAccess?: boolean;
  writeAccess?: boolean;
  deleteAccess?: boolean;
  editAccess?: boolean;
}
