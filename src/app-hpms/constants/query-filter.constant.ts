import { QueryFilterAttribute } from './App.Enums';

export const SearchListPatinet: any[] = [
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Mobile Number'
  },
  {
    id: QueryFilterAttribute.firstname,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.patientUniqueId,
    text: 'Patient Id',
    skipCharLimit: true
  }
];
export const CommonSearch: any[] = [
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Mobile Number'
  },
  {
    id: QueryFilterAttribute.firstname,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.createdDate,
    text: 'Date'
  }
];
export const PrescriptionSearch: any[] = [
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Mobile Number'
  },
  {
    id: QueryFilterAttribute.firstname,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.createdDate,
    text: 'Date'
  }
];
export const PrescriptionTemplateSearch: any[] = [
  {
    id: QueryFilterAttribute.firstname,
    text: 'Name'
  }
];
export const SearchListDrugs: any[] = [
  {
    id: QueryFilterAttribute.drugname,
    text: 'Medicine Name'
  },
  {
    id: QueryFilterAttribute.racknumber,
    text: 'Rack Number'
  },
  {
    id: QueryFilterAttribute.loadalldrugs,
    text: 'Load All Medicines'
  }
];

export const SearchListReportDetails: any[] = [
  {
    id: QueryFilterAttribute.name,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Contact'
  },
  {
    id: QueryFilterAttribute.email,
    text: 'Email'
  },
  {
    id: QueryFilterAttribute.createdDate,
    text: 'Date'
  }
];

export const SearchListReportMaster: any[] = [
  {
    id: QueryFilterAttribute.name,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.description,
    text: 'Description'
  }
];

export const SearchListPatinetReport: any[] = [
  {
    id: QueryFilterAttribute.email,
    text: 'Email'
  },
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Mobile Number'
  },
  {
    id: QueryFilterAttribute.firstname,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.diagnosis,
    text: 'Diagnosis'
  },
  {
    id: QueryFilterAttribute.consultingDoctor,
    text: 'Consulting Doctor'
  }
];
export const SearchMedicineByAndVendorRack: any[] = [
  {
    id: QueryFilterAttribute.racknumber,
    text: 'Rack Number'
  },
  {
    id: QueryFilterAttribute.vendorName,
    text: 'Vendor Name'
  }
];
export const SearchMedicineAndLabTemplate: any[] = [
  {
    id: QueryFilterAttribute.name,
    text: 'Name'
  }
];
export const SearchRichTextReport: any[] = [
  {
    id: QueryFilterAttribute.name,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Contact'
  }
];

export const SearchListDoctorSchedule: any[] = [
  {
    id: QueryFilterAttribute.appointmentDate,
    text: 'Schedule Date'
  },
  {
    id: QueryFilterAttribute.name,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.description,
    text: 'Description'
  }
];

export const SearchListPatientMtp: any[] = [
  {
    id: QueryFilterAttribute.createdDate,
    text: 'Date'
  },
  {
    id: QueryFilterAttribute.name,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.description,
    text: 'Description'
  },
  {
    id: QueryFilterAttribute.weekly,
    text: 'Weekly'
  },
  {
    id: QueryFilterAttribute.monthly,
    text: 'Monthly'
  }
];

export const InPatientSearchFilters: any[] = [
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Mobile Number'
  },
  {
    id: QueryFilterAttribute.firstname,
    text: 'Name'
  },
  {
    id: QueryFilterAttribute.patientid,
    text: 'Patient Id',
    skipCharLimit: true
  },
  {
    id: QueryFilterAttribute.appointmentDate,
    text: 'Booking Date'
  },
  {
    id: QueryFilterAttribute.dischargeDate,
    text: 'Discharge Date'
  }
];
export const PatientCaseSheetFilters: any[] = [
  {
    id: QueryFilterAttribute.patientUniqueId,
    text: 'Unique Id'
  }
];

export const DischargeBillFilters: any[] = [
  {
    id: QueryFilterAttribute.appointmentDate,
    text: 'Admission Date'
  },
  {
    id: QueryFilterAttribute.dischargeDate,
    text: 'Discharge Date'
  },
  {
    id: QueryFilterAttribute.createdDate,
    text: 'Bill Date'
  }
];

export const SearchListPurchaseOrderReceipt: any[] = [
  {
    id: QueryFilterAttribute.orderDate,
    text: 'Order Date'
  },
  {
    id: QueryFilterAttribute.OrderId,
    text: 'Order Id'
  },
  {
    id: QueryFilterAttribute.vendorName,
    text: 'Vendor Name',
    skipCharLimit: true
  }
];

export const ReturnBillFilters: any[] = [
  {
    id: QueryFilterAttribute.billId,
    text: 'Bill Id'
  },
  {
    id: QueryFilterAttribute.createdDate,
    text: 'Bill Date'
  },
  {
    id: QueryFilterAttribute.mobileno,
    text: 'Contact'
  }
];
