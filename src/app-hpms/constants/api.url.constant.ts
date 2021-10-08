export const ApiUrl = {
  gridSettings: './assets/json/grid-config.json',
  reportGridSettings: './assets/json/report-grid-config.json',
  templateGridSettings: './assets/json/template-grid-config.json',
  inventoryGridSettings: './assets/json/inventory-grid-config.json',
  patientGridSettings: './assets/json/patient-grid-config.json',
  adminGridSettings: './assets/json/admin-grid-config.json',
  masterDataGridSettings: './assets/json/master-data-grid-config.json',
  headerSettings: './assets/json/header.json',
  login: 'authentication/login',
  lock: 'authentication/lock?userName=',
  unlock: 'authentication/unlock?userName=',
  changePassword: 'authentication/changePassword',
  menus: 'menu/get',
  onlineBooking: 'onlineBooking/bookAppointment',
  getAllPatients: 'onlineBooking/allBooking/',
  removeAppointment: 'onlineBooking/removeAppointment/',
  getDoctors: 'authentication/allUser/',
  getAllDiagnostics: 'disease/allDisease',
  saveDiagonistics: 'disease/saveDisease',
  deleteDiagonistics: 'disease/deleteDisease/',
  getAllRoles: 'role/allRole/',
  getRole: 'role/role/',
  saveRole: 'role/saveRole',
  deleteRole: 'role/deleteRole/',
  getAllUsers: 'authentication/allUser/',
  getUser: 'authentication/user/',
  saveUser: 'authentication/registerNewUser',
  deleteUser: 'authentication/deleteUser/',
  getAllDrugs: 'drugs/allDrugs/',
  getDrugsDropDown: 'drugs/drugsDropDown',
  getDrug: 'drugs/drugs/',
  saveDrugs: 'drugs/saveDrugs',
  deleteDrug: 'drugs/deleteDrugs/',
  getAllPrescription: 'doctorPrescription/allPrescription/',
  savePrescription: 'doctorPrescription/savePrescription',
  getPrescription: 'doctorPrescription/prescription/',
  getPrescriptionByTemplateId: 'doctorPrescription/prescriptionByTemplateId/',
  deletePrescription: 'doctorPrescription/deletePrescription/',
  getAllPrescriptionDetail: 'doctorsPrescriptionDetail/allPrescriptionDetail/',
  savePrescriptionDetail: 'doctorsPrescriptionDetail/savePrescriptionDetail',
  getPrescriptionDetail: 'doctorsPrescriptionDetail/prescriptionDetail/',
  deletePrescriptionDetail: 'doctorsPrescriptionDetail/deletePrescriptionDetail/',
  getAllMedicalBill: 'medicalBilling/allMedicalBill/',
  saveMedicalBill: 'medicalBilling/saveMedicalBill',
  getMedicalBill: 'medicalBilling/medicalBill/',
  getMedicalBillByPrescription: 'medicalBilling/medicalBillByPrescription/',
  getMedicalBillFromBillTemplate: 'medicalBilling/medicalBillFromBillTemplate/',
  deleteMedicalBill: 'medicalBilling/deleteMedicalBill/',
  getAllMedicalBillDetail: 'medicalBillDetails/allMedicalBillDetails/',
  updateDrugOrder: 'medicalBillDetails/updateDrugOrder',
  getMedicalBillDetailById: 'medicalBillDetails/medicalBillDetails/',
  getAllLaborotaryBill: 'laboratoryBilling/allLaboratoryBill/',
  saveLaboratoryBill: 'laboratoryBilling/saveLaboratoryBill',
  getLaborotaryBill: 'laboratoryBilling/laboratoryBill/',
  getLaboratoryBillFromBillTemplate: 'laboratoryBilling/laboratoryBillFromBillTemplate/',
  deleteLaborotaryBill: 'laboratoryBilling/deleteLaboratoryBill/',
  getAllLaborotaryBillDetails: 'laboratoryBillDetails/allLaboratoryBillDetails/',
  getAllMedicalTest: 'labMedicalTest/allTest/',
  getTestDropDowns: 'labMedicalTest/testDropDowns',
  saveMedicalTest: 'labMedicalTest/saveTest',
  getMedicalTest: 'labMedicalTest/test/',
  deleteMedicalTest: 'labMedicalTest/deleteTest/',
  PatientManagement: {
    Registration: {
      save: 'patientRegistration/save',
      get: 'patientRegistration/get/{id}',
      getAll: 'patientRegistration/all/{filterBy}?value=',
      delete: 'patientRegistration/delete/{id}',
      getPatientList: 'patientRegistration/getPatientList'
    },
    Booking: {
      save: 'patientBooking/save',
      get: 'patientBooking/get/{id}',
      getAll: 'patientBooking/all/{filterBy}?value=',
      getAllHistory: 'patientBooking/allPatientHistory/{patientId}',
      delete: 'patientBooking/delete/{id}',
      updateBookingStatus: 'patientBooking/updateBookingStatus/{bookingId}?status='
    },
    CaseSheet: {
      save: 'patientCaseSheet/save',
      get: 'patientCaseSheet/get/{id}',
      all: 'patientCaseSheet/all',
      delete: 'patientCaseSheet/delete/{id}'
    }
  },
  TaxMaster: {
    save: 'tax/save',
    get: 'tax/get/{id}',
    getAll: 'tax/all/',
    delete: 'tax/delete/{id}'
  },
  Drugs: {
    drugTax: {
      save: 'drugTax/save',
      get: 'drugTax/get/{id}',
      getAll: 'drugTax/all',
      delete: 'drugTax/delete/{id}'
    }
  },
  Lab: {
    labTax: {
      save: 'labTax/save',
      get: 'labTax/get/{id}',
      getAll: 'labTax/all',
      delete: 'labTax/delete/{id}'
    }
  },
  LocationUrl: {
    city: {
      save: 'city/save',
      get: 'city/get/{id}',
      getAll: 'city/all',
      delete: 'city/delete/{id}'
    },
    state: {
      save: 'state/save',
      get: 'state/get/{id}',
      getAll: 'state/all',
      getAllCityByStateId: 'state/allCityByStateId/{id}',
      delete: 'state/delete/{id}'
    }
  },
  Hospital: {
    save: 'hospital/save',
    get: 'hospital/get/{id}',
    getAll: 'hospital/all',
    delete: 'hospital/delete/{id}'
  },
  Laboratory: {
    save: 'laboratory/save',
    get: 'laboratory/get/{id}',
    getAll: 'laboratory/all',
    delete: 'laboratory/delete/{id}'
  },
  Pharmacy: {
    save: 'pharmacy/save',
    get: 'pharmacy/get/{id}',
    getAll: 'pharmacy/all',
    delete: 'pharmacy/delete/{id}'
  },
  Vendor: {
    save: 'vendor/save',
    get: 'vendor/get/{id}',
    getAll: 'vendor/all',
    selectList: 'vendor/selectList',
    delete: 'vendor/delete/{id}'
  },
  PrescriptionMasterManagement: {
    drugDosage: {
      save: 'drugDosage/save',
      get: 'drugDosage/get/{id}',
      getAll: 'drugDosage/all',
      delete: 'drugDosage/delete/{id}'
    },
    drugFrequency: {
      save: 'drugFrequency/save',
      get: 'drugFrequency/get/{id}',
      getAll: 'drugFrequency/all',
      delete: 'drugFrequency/delete/{id}'
    }
  },
  Prescription: {
    details: {
      prescriptionByHistory: 'doctorPrescription/prescriptionByHistory/{id}?value='
    }
  },
  OnlineChat: {
    onlineConsulting: {
      save: 'onlineConsulting/save',
      get: 'onlineConsulting/get/{id}',
      getAll: 'onlineConsulting/all',
      delete: 'onlineConsulting/delete/{id}'
    },
    onlineConsultingDetail: {
      save: 'onlineConsultingDetail/save',
      get: 'onlineConsultingDetail/get/{id}',
      getAll: 'onlineConsultingDetail/all',
      delete: 'onlineConsultingDetail/delete/{id}'
    }
  },
  Document: {
    PrintPdf: {
      printMedicalBill: 'PDF/printMedicalBill/',
      printLaboratoryBill: 'PDF/printLaboratoryBill/',
      printLaboratoryReport: 'PDF/printLaboratoryReport/',
      printPrescription: 'PDF/printPrescription/'
    }
  },
  HospitalReports: {
    ReportDesignerMaster: {
      save: 'hospitalReportDesignerMaster/save',
      get: 'hospitalReportDesignerMaster/get/{id}',
      getAll: 'hospitalReportDesignerMaster/all/',
      delete: 'hospitalReportDesignerMaster/delete/{id}'
    },
    ReportDesignerDetails: {
      save: 'hospitalReportDetails/save',
      get: 'hospitalReportDetails/get/{id}',
      getAll: 'hospitalReportDetails/all/',
      delete: 'hospitalReportDetails/delete/{id}'
    },
    RichTextReportTemplate: {
      save: 'richTextReportTemplate/save',
      get: 'richTextReportTemplate/get/{id}',
      getReportHtmlString: 'richTextReportTemplate/getReportHtmlString/',
      getAll: 'richTextReportTemplate/all/',
      delete: 'richTextReportTemplate/delete/{id}'
    },
    RichTextReport: {
      save: 'richTextReport/save',
      get: 'richTextReport/get/{id}',
      getAll: 'richTextReport/all/',
      delete: 'richTextReport/delete/{id}'
    }
  },
  Permission: {
    UserMenuPermission: {
      save: 'userMenuPermission/save',
      getAll: 'userMenuPermission/all/'
    },
    UserRoleMenuPermission: {
      save: 'userRoleMenuPermission/save',
      getAll: 'userRoleMenuPermission/all/'
    },
    UserScreenPermission: {
      save: 'userScreenPermission/save',
      all: 'userScreenPermission/all/'
    }
  },
  PrescriptionTemplateManagement: {
    PrecriptionTemplate: {
      all: 'prescriptionTemplate/all/',
      save: 'prescriptionTemplate/save',
      get: 'prescriptionTemplate/get/',
      delete: 'prescriptionTemplate/delete/'
    },
    PrecriptionTemplateDetails: {
      all: 'prescriptionTemplateDetail/all/',
      save: 'prescriptionTemplateDetail/save',
      get: 'prescriptionTemplateDetail/get/',
      delete: 'prescriptionTemplateDetail/delete/'
    }
  },
  MedicalBillTemplateManagement: {
    MedicalBillTemplate: {
      all: 'medicalBillTemplate/all/',
      save: 'medicalBillTemplate/save',
      get: 'medicalBillTemplate/get/',
      delete: 'medicalBillTemplate/delete/'
    },
    MedicalBillTemplateDetails: {
      all: 'medicalBillDetailTemplate/all/',
      save: 'medicalBillDetailTemplate/save',
      get: 'medicalBillDetailTemplate/get/',
      delete: 'medicalBillDetailTemplate/delete/'
    }
  },
  LaboratoryBillTemplateManagement: {
    LaboratoryBillTemplate: {
      all: 'laboratoryBillTemplate/all/',
      save: 'laboratoryBillTemplate/save',
      get: 'laboratoryBillTemplate/get/',
      delete: 'laboratoryBillTemplate/delete/'
    },
    LaboratoryBillTemplateDetails: {
      all: 'laboratoryBillDetailTemplate/all/',
      save: 'laboratoryBillDetailTemplate/save',
      get: 'laboratoryBillDetailTemplate/get/',
      delete: 'laboratoryBillDetailTemplate/delete/'
    }
  },
  Inventory: {
    InventoryType: {
      all: 'inventoryType/all/',
      save: 'inventoryType/save',
      get: 'inventoryType/get/',
      delete: 'inventoryType/delete/'
    },
    Inventory: {
      all: 'inventory/all/',
      save: 'inventory/save',
      get: 'inventory/get/',
      delete: 'inventory/delete/'
    },
    LicenseRegistration: {
      all: 'hospitalLicense/all/',
      save: 'hospitalLicense/save',
      get: 'hospitalLicense/get/',
      delete: 'hospitalLicense/delete/'
    }
  },
  Reports: {
    LaboratoryReport: {
      GetReports: 'LaboratoryReport/GetReports/'
    },
    PatientReport: {
      GetPatientReportBy: 'PatientReport/GetPatientReportBy?queryFilterAttribute={queryFilterAttribute}&value=',
      GetReports: 'PatientReport/GetReports/'
    },
    PharmacyReport: {
      GetMedicineExpiryReports: 'PharmacyReport/GetMedicineExpiryReports?date={date}&expiresInDays=',
      GetPharmacyStockReport: 'PharmacyReport/GetPharmacyStockReport',
      GetMedicineReportByVendor: 'PharmacyReport/GetMedicineReportByVendor?vendorName=',
      GetPharmacyRackReport: 'PharmacyReport/GetPharmacyRackReport?rackNumber=',
      GetReports: 'PharmacyReport/GetReports'
    }
  },
  Files: {
    Download: 'Files/download'
  },
  Admin: {
    SchedulerConfig: {
      all: 'schedulerConfig/all/',
      save: 'schedulerConfig/save',
      get: 'schedulerConfig/get/',
      delete: 'schedulerConfig/delete/'
    },
    NotificationConfig: {
      all: 'notificationConfig/all/',
      save: 'notificationConfig/save',
      get: 'notificationConfig/get/',
      delete: 'notificationConfig/delete/'
    },
    NotificationMapConfig: {
      all: 'userNotificationMap/all/',
      save: 'userNotificationMap/save',
      get: 'userNotificationMap/get/',
      delete: 'userNotificationMap/delete/'
    }
  },
  PurchaseOrder: {
    MedicineMaster: {
      all: 'medicineMaster/all/',
      save: 'medicineMaster/save',
      get: 'medicineMaster/get/',
      delete: 'medicineMaster/delete/'
    },
    PurchaseOrderMaster: {
      all: 'purchaseOrderMaster/all/',
      save: 'purchaseOrderMaster/save',
      get: 'purchaseOrderMaster/get/',
      delete: 'purchaseOrderMaster/delete/'
    },
    PurchaseOrderDetails: {
      all: 'purchaseOrderDetails/all/',
      allByMedicineName: 'purchaseOrderDetails/all?medicineName=',
      save: 'purchaseOrderDetails/save',
      get: 'purchaseOrderDetails/get/',
      delete: 'purchaseOrderDetails/delete/',
      moveMedicineToPharmacy: 'purchaseOrderDetails/moveMedicineToPharmacy'
    }
  },
  Chat: {
    ItemsList: 'Chat/Items/{userId}',
    ChatHub: 'hpmsHub'
  },
  MedicineList: {
    all: 'MedicineList/all'
  }
};
