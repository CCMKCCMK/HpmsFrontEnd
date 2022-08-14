import { Injectable } from '@angular/core';
import { AppRoles, StorageKey } from 'app-hpms/constants/App.Enums';
import { HelperService } from '../../shared/services/helper.service';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  constructor(private helperservice: HelperService) {}
  get isDoctor(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.Doctor.toLowerCase();
  }
  get isAdmin(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.Admin.toLowerCase();
  }
  get isUser(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.User.toLowerCase();
  }
  get isStaffNurse(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.StaffNurse.toLowerCase();
  }
  get isReception(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.Reception.toLowerCase();
  }
  get isOnlineConsultingUser(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.OnlineConsultingUser.toLowerCase();
  }
  get isOnlineConsultingDoctor(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.OnlineConsultingDoctor.toLowerCase();
  }

  get isPatient(): boolean {
    return this.helperservice.getLocalStorage(StorageKey.UserRole).toLowerCase() === AppRoles.Patient.toLowerCase();
  }
}
