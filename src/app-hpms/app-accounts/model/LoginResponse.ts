import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GeneralSettings } from './general-settings.model';

export interface LoginResponse {
  token: string;
  role: string;
  userId: string;
  userName: string;
  isRootUser: boolean;
  menus: RouteData[];
  generalSettings: GeneralSettings;
}
