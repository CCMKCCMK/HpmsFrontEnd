export interface RoleScreenPermission {
  hprspid: number;
  roleid: string;
  routepath: string;
  screenName?: string;
  readAccess: boolean | null;
  writeAccess: boolean | null;
  deleteAccess: boolean | null;
  editAccess: boolean | null;
}
