export interface UserScreenPermission {
  hpspid: number;
  routepath: string;
  userid?: number;
  read?: boolean;
  write?: boolean;
  delete?: boolean;
  edit?: boolean;
}
