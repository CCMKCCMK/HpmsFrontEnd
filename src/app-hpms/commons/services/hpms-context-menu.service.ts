import { Injectable } from '@angular/core';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';

@Injectable({ providedIn: 'root' })
export class HpmsContextMenuService {
  get PatientRegistration(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      { text: 'New Booking', title: 'Execute New Booking', id: ContextMenuConstants.Ids.PatientBooking, icon: 'plus' },
      {
        text: 'In Patient Admission',
        title: 'Execute New In Patient Admission',
        id: ContextMenuConstants.Ids.InPatientBooking,
        icon: 'plus'
      },
      { text: 'View History', title: 'View Patient History', id: ContextMenuConstants.Ids.PatientHistory, icon: 'history' },
      { text: 'Download Card', title: 'Download Card', id: ContextMenuConstants.Ids.PatientCard, icon: 'download' }
    ];
    return contextMenu;
    //assignment_ind
  }
  get PatientBooking(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      { icon: 'history', text: 'View History', title: 'View Patient History', id: ContextMenuConstants.Ids.PatientHistory },
      {
        icon: 'clipboard',
        text: 'Create Prescription',
        title: 'Create new prescription for patient',
        id: ContextMenuConstants.Ids.CreatePatientPrescription
      },
      {
        icon: 'repeat',
        text: 'Update Patient Booking Status',
        title: 'Update Patient Booking Status',
        id: ContextMenuConstants.Ids.UpdatePatientBookingStatus
      },
      {
        icon: 'copy',
        text: 'Print Token',
        title: 'Print Token',
        id: ContextMenuConstants.Ids.ThermalPrint
      },
      {
        icon: 'view-columns',
        text: 'View/Edit Discharge Bill',
        title: 'View/Edit Discharge Bill',
        id: ContextMenuConstants.Ids.View_EditDischargeBill
      }
    ];
    return contextMenu;
  }
  get PatientLaboratoryBooking(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      { icon: 'history', text: 'View History', title: 'View Patient History', id: ContextMenuConstants.Ids.PatientHistory },
      {
        icon: 'plus',
        text: 'Create Laboratory Bill',
        title: 'Create Laboratory Bill',
        id: ContextMenuConstants.Ids.CreatePatientLaboratoryBilling
      },
      {
        icon: 'repeat',
        text: 'Update Patient Booking Status',
        title: 'Update Patient Booking Status',
        id: ContextMenuConstants.Ids.UpdatePatientBookingStatus
      },
      {
        icon: 'copy',
        text: 'Print Token',
        title: 'Print Token',
        id: ContextMenuConstants.Ids.ThermalPrint
      }
    ];
    return contextMenu;
  }
  get PrescriptionTemplate(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'clipboard',
        text: 'Generate Patient Prescription',
        title: 'Generate Patient Prescription',
        id: ContextMenuConstants.Ids.GeneratePrescriptionFromTemplate
      }
    ];
    return contextMenu;
  }
  get MedicalBillTemplate(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'plus',
        text: 'Create Medical Bill',
        title: 'Create Medical Bill',
        id: ContextMenuConstants.Ids.GenerateMedicalBillTemplate
      }
    ];
    return contextMenu;
  }
  get LaboratoryBillTemplate(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'plus',
        text: 'Create Laboratory Bill',
        title: 'Create Laboratory Bill',
        id: ContextMenuConstants.Ids.GenerateLaboratoryBillTemplate
      }
    ];
    return contextMenu;
  }
  get PatientHistory(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'printer',
        text: 'View & Print Prescription',
        title: 'View patient prescription',
        id: ContextMenuConstants.Ids.ViewPatientPrescription
      },
      {
        icon: 'plus',
        text: 'Create Medical Bill',
        title: 'Create Medical Bill',
        id: ContextMenuConstants.Ids.CreatePatientMedicalBilling
      }
    ];
    return contextMenu;
  }
  get MedicalBilling(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'eye',
        text: 'View Medical Bill',
        title: 'View Patient Medical Bill',
        id: ContextMenuConstants.Ids.ViewPatientMedicalBilling
      },
      {
        icon: 'download',
        text: 'Download Medical Bill',
        title: 'Download Patient Medical Bill',
        id: ContextMenuConstants.Ids.DownloadFile
      },
      {
        icon: 'copy',
        text: 'View/Thermal Print Medical Bill',
        title: 'View/Thermal Print Medical Bill',
        id: ContextMenuConstants.Ids.ThermalPrint
      }
    ];
    return contextMenu;
  }
  get LaboratoryBilling(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'eye',
        text: 'View Laboratory Bill',
        title: 'View Laboratory Bill',
        id: ContextMenuConstants.Ids.ViewPatientLaboratoryBilling
      },
      {
        icon: 'download',
        text: 'Download Laboratory Bill',
        title: 'Download Laboratory Bill',
        id: ContextMenuConstants.Ids.DownloadFile
      },
      {
        icon: 'printer',
        text: 'Print Laboratory Report',
        title: 'Print Laboratory Report',
        id: ContextMenuConstants.Ids.PrintPatientLaboratoryReport
      },
      {
        icon: 'copy',
        text: 'View/Thermal Print Medical Bill',
        title: 'View/Thermal Print Medical Bill',
        id: ContextMenuConstants.Ids.ThermalPrint
      }
    ];
    return contextMenu;
  }
  get HospitalReportDesignerDetails(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'printer',
        text: 'Print Report Details',
        title: 'Print Report Details',
        id: ContextMenuConstants.Ids.PrintHospitalReportDesignerDetails
      },
      {
        icon: 'eye',
        text: 'View Report Details',
        title: 'View Report Details',
        id: ContextMenuConstants.Ids.ViewHospitalReportDesignerDetails
      }
    ];
    return contextMenu;
  }
  get PurchasePayment(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'download',
        text: 'Download File',
        title: 'Download File',
        id: ContextMenuConstants.Ids.DownloadFile
      },
      {
        icon: 'print',
        text: 'Download Invoice',
        title: 'Download Invoice',
        id: ContextMenuConstants.Ids.DownloadInvoice
      }
    ];
    return contextMenu;
  }
  get FileManager(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        icon: 'download',
        text: 'Download File',
        title: 'Download File',
        id: ContextMenuConstants.Ids.DownloadFile
      }
    ];
    return contextMenu;
  }
  get PurchaseOrderMoveMedicine(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        text: 'Move Medicine To Pharmacy',
        title: 'Moves Medicine To Pharmacy',
        id: ContextMenuConstants.Ids.MoveMedicineToPharmacy,
        icon: 'switch'
      }
    ];
    return contextMenu;
  }
  get ItemDetailsContext(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        text: 'Details',
        title: 'Details',
        id: ContextMenuConstants.Ids.ItemDetails,
        icon: 'eye'
      },
      {
        text: 'Payment Details',
        title: 'Payment Details',
        id: ContextMenuConstants.Ids.PaymentDetails,
        icon: 'rupee'
      }
    ];
    return contextMenu;
  }
  get HospitalWards(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        text: 'Details',
        title: 'Details',
        id: ContextMenuConstants.Ids.WardDetails,
        icon: 'eye'
      }
    ];
    return contextMenu;
  }
  get MedicalBillReturn(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        text: 'Return Bill',
        title: 'Return Bill',
        id: 'ReturnBill',
        icon: 'sync'
      }
    ];
    return contextMenu;
  }
  get UpdateMedicineStock(): GridContextMenu[] {
    const contextMenu: GridContextMenu[] = [
      {
        text: 'Update Stock',
        title: 'Update Stock',
        id: ContextMenuConstants.Ids.UpdateStock,
        icon: 'refresh'
      }
    ];
    return contextMenu;
  }
}
