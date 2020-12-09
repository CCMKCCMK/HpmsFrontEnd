import { RouteData } from 'app-hpms/commons/model/route-data.model';

export interface LoginResponse {
  token: string;
  role: string;
  menus: RouteData[];
}
