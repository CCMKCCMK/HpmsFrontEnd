import { Injectable } from '@angular/core';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';

@Injectable({ providedIn: 'root' })
export class HpmsContextMenuService {
  get PatientRegistration(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      { text: 'New Booking', title: 'Execute New Booking', id: ContextMenuConstants.Ids.PatientBooking, icon: 'book' },
      { text: 'View History', title: 'View Patient History', id: ContextMenuConstants.Ids.PatientHistory, icon: 'history' }
    ];
    return contextMenu;
    //assignment_ind
  }
  get PatientBooking(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      { icon: 'history', text: 'View History', title: 'View Patient History', id: ContextMenuConstants.Ids.PatientHistory },
      {
        icon: 'assignment_ind',
        text: 'Create Prescription',
        title: 'Create new prescription for patient',
        id: ContextMenuConstants.Ids.CreatePatientPrescription
      },
      {
        icon: 'content_paste',
        text: 'Create Medical Bill',
        title: 'Create Medical Bill',
        id: ContextMenuConstants.Ids.CreatePatientMedicalBilling
      },
      {
        icon: 'bubble_chart',
        text: 'Create Laboratory Bill',
        title: 'Create Laboratory Bill',
        id: ContextMenuConstants.Ids.CreatePatientLaboratoryBilling
      }
    ];
    return contextMenu;
  }

  get PrescriptionTemplate(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'assignment_ind',
        text: 'Generate Patient Prescription',
        title: 'Generate Patient Prescription',
        id: ContextMenuConstants.Ids.GeneratePrescriptionFromTemplate
      }
    ];
    return contextMenu;
  }
  get PatientHistory(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'content_paste',
        text: 'Create Medical Bill',
        title: 'Create Medical Bill',
        id: ContextMenuConstants.Ids.CreatePatientMedicalBilling
      },
      {
        icon: 'print',
        text: 'View & Print Prescription',
        title: 'View patient prescription',
        id: ContextMenuConstants.Ids.ViewPatientPrescription
      }
    ];
    return contextMenu;
  }
  get MedicalBilling(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'view_day',
        text: 'View Medical Bill',
        title: 'View Patient Medical Bill',
        id: ContextMenuConstants.Ids.ViewPatientMedicalBilling
      }
    ];
    return contextMenu;
  }
  get LaboratoryBilling(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'view_headline',
        text: 'View Laboratory Bill',
        title: 'View Laboratory Bill',
        id: ContextMenuConstants.Ids.ViewPatientLaboratoryBilling
      }
    ];
    return contextMenu;
  }
  get HospitalReportDesignerMaster(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'receipt',
        text: 'Edit Hospital Report Master',
        title: 'Edit Hospital Report Master',
        id: ContextMenuConstants.Ids.EditHospitalReportMasterDesigner
      }
    ];
    return contextMenu;
  }
  get HospitalReportDesignerDetails(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'print',
        text: 'Print Report Details',
        title: 'Print Report Details',
        id: ContextMenuConstants.Ids.PrintHospitalReportDesignerDetails
      },
      {
        icon: 'edit',
        text: 'Edit Report Details',
        title: 'Edit Report Details',
        id: ContextMenuConstants.Ids.EditHospitalReportDesignerMasterDetails
      },
      {
        icon: 'view_compact',
        text: 'View Report Details',
        title: 'View Report Details',
        id: ContextMenuConstants.Ids.ViewHospitalReportDesignerDetails
      }
    ];
    return contextMenu;
  }
}
