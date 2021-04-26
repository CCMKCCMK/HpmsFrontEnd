export interface UserScreenPermission {
  hpspId: number;
  routePath: string;
  screenName?: string;
  userId?: number;
  readAccess?: boolean;
  writeAccess?: boolean;
  deleteAccess?: boolean;
  editAccess?: boolean;
}
