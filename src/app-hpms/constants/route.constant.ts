import { RouteData } from 'app-hpms/commons/model/route-data.model';

export const RootROUTES: RouteData[] = [
  { path: 'hpmsHospitalHome', title: 'Hospital Management', icon: 'local_hospital' },
  { path: 'hpmsAdmin', title: 'Admin', icon: 'settings' },
  // { path: 'hpmsOnlineChat', title: 'Chat Hub', icon: 'message' },
  { path: 'hpmsReportDesigner', title: 'Hospital Reports ', icon: 'receipt_long' },
  { path: 'hpmsPermission', title: 'Permission', icon: 'control_point_duplicate' }
];
