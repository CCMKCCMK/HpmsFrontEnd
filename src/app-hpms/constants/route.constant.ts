import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from './App.Constants';

export const RootROUTES: RouteData[] = [
  { path: GlobalConstant.hpmsHospitalHome, title: 'Hospital Management', icon: 'local_hospital' },
  { path: GlobalConstant.hpmsAdmin, title: 'Admin', icon: 'settings' },
  { path: GlobalConstant.hpmsDoctor, title: 'Doctors', icon: 'employee' },
  { path: GlobalConstant.hpmsReportDesigner, title: 'Hospital Reports ', icon: 'receipt_long' },
  { path: GlobalConstant.hpmsPermission, title: 'Permission', icon: 'control_point_duplicate' },
  { path: GlobalConstant.hpmsPurchase, title: 'Purchase', icon: 'file-group' },
  { path: GlobalConstant.hpmsTemplates, title: 'Templates', icon: 'file-group' },
  { path: GlobalConstant.hpmsInventory, title: 'Inventory', icon: 'layers' }
];
