export const ApiUrl = {
  gridSettings: './assets/json/grid-config.json',
  reportGridSettings: './assets/json/report-app-grid-config.json',
  templateGridSettings: './assets/json/template-app-grid-config.json',
  inventoryGridSettings: './assets/json/inventory-app-grid-config.json',
  patientGridSettings: './assets/json/patient-app-grid-config.json',
  adminGridSettings: './assets/json/admin-app-grid-config.json',
  masterDataGridSettings: './assets/json/master-data-grid-config.json',
  doctorAppGridSettings: './assets/json/doctor-app-grid-config.json',
  inPatientAppGridSettings: './assets/json/in-patient-app-grid-config.json',
  wardAppGridSettings: './assets/json/ward-app-grid-config.json',
  appCustomSettings: './assets/json/app-custom-settings.json',
  dropdownSettings: './assets/json/dropdown-settings.json',
  purchaseGridSettings: './assets/json/purchase-app-grid-config.json',
  utilityGridSettings: './assets/json/utility-grid-config.json',
  login: 'authentication/login',
  lock: 'authentication/lock?loginEmailId=',
  unlock: 'authentication/unlock?loginEmailId=',
  changePassword: 'authentication/changePassword',
  addUserRoleIdentity: 'UserRoleApiManager/AddUserRole',
  menus: 'menu/get',
  onlineBooking: 'onlineBooking/bookAppointment',
  getAllPatients: 'onlineBooking/allBooking/',
  removeAppointment: 'onlineBooking/removeAppointment/',
  getDoctors: 'authentication/allUser/',
  getAllDiagnostics: 'disease/allDisease',
  saveDiagonistics: 'disease/saveDisease',
  deleteDiagonistics: 'disease/deleteDisease/',
  getAllRoles: 'authentication/getRoles',
  getRole: 'role/role?=roleId',
  saveRole: 'role/saveRole',
  deleteRole: 'role/deleteRole?roleName=',
  getAllUsers: 'authentication/allUser',
  saveUserToMembershipIdentity: 'authentication/registerNewUser',
  deleteUser: 'authentication/deleteUser?loginEmailId=',
  getAllDrugs: 'drugs/allDrugs/',
  updateDrugQuantity: 'drugs/UpdateMedicineStock',
  stockCountInfo: 'drugs/stockCountInfo?medicineName=',
  getDrugsDropDown: 'drugs/drugsDropDown',
  getDrugsByPrescription: 'drugs/drugsByIds',
  getDrug: 'drugs/drugs/',
  saveDrugs: 'drugs/saveDrugs',
  deleteDrug: 'drugs/deleteDrugs/',
  validateAddNewDrug: 'drugs/validateAddNewDrug/',
  getAllPrescription: 'doctorPrescription/allPrescription/',
  savePrescription: 'doctorPrescription/savePrescription',
  getPrescription: 'doctorPrescription/prescription/',
  getPrescriptionByTemplateId: 'doctorPrescription/prescriptionByTemplateId/',
  deletePrescription: 'doctorPrescription/deletePrescription/',
  getAllPrescriptionDetail: 'doctorsPrescriptionDetail/allPrescriptionDetail/',
  getAllPrescriptioByBookingId: 'doctorsPrescriptionDetail/allByBooking/',
  savePrescriptionDetail: 'doctorsPrescriptionDetail/savePrescriptionDetail',
  getPrescriptionDetail: 'doctorsPrescriptionDetail/prescriptionDetail/',
  deletePrescriptionDetail: 'doctorsPrescriptionDetail/deletePrescriptionDetail/',
  getAllMedicalBill: 'medicalBilling/allMedicalBill/',
  medicalBillsForReturns: 'medicalBillDetails/medicalBillsForReturns/',
  saveMedicalBill: 'medicalBilling/saveMedicalBill',
  getMedicalBill: 'medicalBilling/medicalBill/',
  getMedicalBillByPrescription: 'medicalBilling/medicalBillByPrescription/',
  getMedicalBillFromBillTemplate: 'medicalBilling/medicalBillFromBillTemplate/',
  deleteMedicalBill: 'medicalBilling/deleteMedicalBill/',
  getAllMedicalBillDetail: 'medicalBillDetails/allMedicalBillDetails/',
  updateDrugOrder: 'medicalBillDetails/updateDrugOrder',
  returnMedicinesFromPatient: 'medicalBillDetails/updateReturnMedicine',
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
  HospitalSupportedService: {
    save: 'hospitalSupportedService/save',
    get: 'hospitalSupportedService/get/',
    all: 'hospitalSupportedService/all',
    delete: 'hospitalSupportedService/delete/'
  },
  PatientManagement: {
    Registration: {
      save: 'patientRegistration/save',
      get: 'patientRegistration/get/',
      getAll: 'patientRegistration/all/{filterBy}?value=',
      delete: 'patientRegistration/delete/',
      getPatientList: 'patientRegistration/getPatientList',
      getPatientsBySearchKey: 'patientRegistration/getPatientsBySearchKey?searchKey='
    },
    Booking: {
      save: 'patientBooking/save',
      get: 'patientBooking/get/{id}',
      getAll: 'patientBooking/all',
      getAllHistory: 'patientBooking/allPatientHistory/{patientId}',
      getPatientToken: 'patientBooking/getPatientToken',
      delete: 'patientBooking/delete/{id}',
      updateBookingStatus: 'patientBooking/updateBookingStatus/{bookingId}?status='
    },
    CaseSheet: {
      save: 'patientCaseSheet/save',
      get: 'patientCaseSheet/get/',
      all: 'patientCaseSheet/allPatientCaseSheet/',
      delete: 'patientCaseSheet/delete/'
    },
    CaseSheetDetails: {
      save: 'patientCaseSheetDetails/save',
      saveByOpId: 'patientCaseSheetDetails/saveByOpId',
      get: 'patientCaseSheetDetails/get/',
      getTotalUploadedSheets: 'patientCaseSheetDetails/getTotalUploadedSheets',
      all: 'patientCaseSheetDetails/allDetailsByCaseSheet/',
      delete: 'patientCaseSheetDetails/delete/'
    },
    OnGoingCriticalTreatments: {
      save: 'onGoingCriticalTreatments/save',
      get: 'onGoingCriticalTreatments/get/',
      all: 'onGoingCriticalTreatments/all',
      delete: 'onGoingCriticalTreatments/delete/'
    },
    DentalPatientTeethExamination: {
      save: 'dentalPatientTeethExamination/save',
      get: 'dentalPatientTeethExamination/get/',
      all: 'patientOnGoingTreatments/all',
      allByPatientId: 'dentalPatientTeethExamination/all/',
      delete: 'dentalPatientTeethExamination/delete/'
    },
    PatientOnGoingTreatments: {
      save: 'patientOnGoingTreatments/save',
      allByPatientId: 'patientOnGoingTreatments/all/',
      get: 'patientOnGoingTreatments/get/',
      all: 'patientOnGoingTreatments/all',
      delete: 'patientOnGoingTreatments/delete/'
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
    },
    patientLabTestBooking: {
      save: 'patientLaboratoryBooking/save',
      get: 'patientLaboratoryBooking/get/{id}',
      getAll: 'patientLaboratoryBooking/all/{filterBy}?value=',
      getAllHistory: 'patientLaboratoryBooking/allPatientHistory/{patientId}',
      delete: 'patientLaboratoryBooking/delete/{id}',
      updateBookingStatus: 'patientLaboratoryBooking/updateBookingStatus/{bookingId}?status='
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
  HpmsMasterManagement: {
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
    },
    billEntityTypeConfig: {
      save: 'billEntityTypeConfig/save',
      get: 'billEntityTypeConfig/get/{id}',
      getAll: 'billEntityTypeConfig/all',
      delete: 'billEntityTypeConfig/delete/{id}'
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
      get: 'hospitalReportDetails/get',
      getAll: 'hospitalReportDetails/all/',
      delete: 'hospitalReportDetails/delete'
    },
    RichTextReportTemplate: {
      save: 'richTextReportTemplate/save',
      get: 'richTextReportTemplate/get/',
      getReportHtmlString: 'richTextReportTemplate/getReportHtmlString/',
      getAll: 'richTextReportTemplate/all',
      delete: 'richTextReportTemplate/delete/'
    },
    RichTextReport: {
      save: 'richTextReport/save',
      get: 'richTextReport/get/',
      getAll: 'richTextReport/all',
      delete: 'richTextReport/delete/'
    }
  },
  Permission: {
    MenuPermisssion: {
      userMenus: 'MenuPermisssion/userMenus?isRootUser={isRootUser}&loginUserName={loginUserName}&role={role}'
    },
    UserMenuPermission: {
      save: 'userMenuPermission/save',
      getAll: 'userMenuPermission/all?loginEmailId='
    },
    UserRoleMenuPermission: {
      save: 'userRoleMenuPermission/save',
      getAll: 'userRoleMenuPermission/all?roleName='
    },
    UserScreenPermission: {
      save: 'userScreenPermission/save',
      all: 'userScreenPermission/all?loginEmailId='
    },
    RoleScreenPermission: {
      save: 'RoleScreenPermission/save',
      all: 'RoleScreenPermission/all?roleId='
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
      GetReports: 'PharmacyReport/GetReports',
      GetSalesReports: 'PharmacyReport/GetSalesReports'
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
      all: 'medicineMaster/all?medicineName=',
      save: 'medicineMaster/save',
      get: 'medicineMaster/get/',
      delete: 'medicineMaster/delete/'
    },
    PurchaseOrderMaster: {
      all: 'purchaseOrderMaster/all/{filterBy}?value=',
      purchaseReport: 'purchaseOrderMaster/purchaseReport/',
      getItemsForReceipt: 'purchaseOrderMaster/getItemsForReceipt/',
      save: 'purchaseOrderMaster/save',
      get: 'purchaseOrderMaster/get/',
      delete: 'purchaseOrderMaster/delete/'
    },
    PurchaseOrderDetails: {
      all: 'purchaseOrderDetails/all/',
      allByMedicineName: 'purchaseOrderDetails/all?medicineName=',
      save: 'purchaseOrderDetails/save',
      saveDetail: 'purchaseOrderDetails/saveDetail',
      get: 'purchaseOrderDetails/get/',
      delete: 'purchaseOrderDetails/delete/',
      getDetailsForReceipts: 'purchaseOrderDetails/getDetailsForReceipts/'
    }
  },
  PurchaseReceipt: {
    PurchaseReceiptMaster: {
      all: 'purchaseReceiptMaster/all/{filterBy}?value=',
      purchaseReport: 'purchaseReceiptMaster/purchaseReport/',
      save: 'purchaseReceiptMaster/save',
      get: 'purchaseReceiptMaster/get/',
      delete: 'purchaseReceiptMaster/delete/'
    },
    PurchaseReceiptDetails: {
      getReceiptDetails: 'purchaseReceiptDetails/getReceiptDetails/',
      all: 'purchaseReceiptDetails/all/',
      allByMedicineName: 'purchaseReceiptDetails/all?medicineName=',
      save: 'purchaseReceiptDetails/save',
      saveDetail: 'purchaseReceiptDetails/saveDetail',
      get: 'purchaseReceiptDetails/get/',
      delete: 'purchaseReceiptDetails/delete/',
      getMoveMedicineQuantity: 'purchaseReceiptDetails/getMoveMedicineQuantity',
      moveMedicineToPharmacy: 'purchaseReceiptDetails/moveMedicineToPharmacy'
    },
    PurchaseOrderPayments: {
      all: 'purchaseOrderPayment/all/',
      save: 'purchaseOrderPayment/save',
      get: 'purchaseOrderPayment/get/',
      delete: 'purchaseOrderPayment/delete/'
    }
  },
  Chat: {
    ItemsList: 'Chat/Items/',
    ChatHub: 'hpmsHub'
  },
  MedicineList: {
    all: 'MedicineList/all?loadFromMaster='
  },
  Doctor: {
    DoctorManagement: {
      save: 'doctorsMaster/save',
      get: 'doctorsMaster/get/',
      all: 'doctorsMaster/all',
      delete: 'doctorsMaster/delete/'
    },
    DoctorsSchedule: {
      save: 'doctorsSchedule/save',
      get: 'doctorsSchedule/get/',
      all: 'doctorsSchedule/all/',
      delete: 'doctorsSchedule/delete/'
    },
    DoctorsServicesMap: {
      save: 'doctorsServicesMap/save',
      get: 'doctorsServicesMap/get/',
      all: 'doctorsServicesMap/all',
      delete: 'doctorsServicesMap/delete/'
    }
  },
  InPatient: {
    InPatientDoctorsMap: {
      save: 'inPatientDoctorsMap/save',
      get: 'inPatientDoctorsMap/get/',
      all: 'inPatientDoctorsMap/all',
      delete: 'inPatientDoctorsMap/delete/'
    },
    InPatientLaboratoryMap: {
      save: 'inPatientLaboratoryMap/save',
      get: 'inPatientLaboratoryMap/get/',
      all: 'inPatientLaboratoryMap/all',
      delete: 'inPatientLaboratoryMap/delete/'
    },
    InPatientRadiology: {
      save: 'inPatientRadiology/save',
      get: 'inPatientRadiology/get/',
      all: 'inPatientRadiology/all',
      delete: 'inPatientRadiology/delete/'
    },
    InPatientSchedule: {
      save: 'inPatientSchedule/save',
      get: 'inPatientSchedule/get/',
      all: 'inPatientSchedule/all',
      delete: 'inPatientSchedule/delete/'
    },
    OutPatientSchedule: {
      save: 'outPatientSchedule/save',
      get: 'outPatientSchedule/get/',
      notifyOpSchedule: 'outPatientSchedule/notifyOpSchedule?date=',
      all: 'outPatientSchedule/all',
      delete: 'outPatientSchedule/delete/'
    },
    PatientMtp: {
      save: 'InPatientMtp/save',
      get: 'InPatientMtp/get/',
      all: 'InPatientMtp/all/{filterBy}?value=',
      delete: 'InPatientMtp/delete/'
    },
    PatientNurseMap: {
      save: 'InPatientNurseMap/save',
      get: 'InPatientNurseMap/get/',
      all: 'InPatientNurseMap/all/',
      allByPatientIdId: 'InPatientNurseMap/allByPatientId/',
      getByPatientBookingId: 'InPatientNurseMap/getByPatientBookingId/',
      delete: 'InPatientNurseMap/delete/'
    },
    PatientMedicineSchedule: {
      save: 'InPatientMedicineSchedule/save',
      get: 'InPatientMedicineSchedule/get/',
      all: 'InPatientMedicineSchedule/all/',
      allByPatientNurseMapId: 'InPatientMedicineSchedule/allByPatientNurseMapId/',
      delete: 'InPatientMedicineSchedule/delete/'
    }
  },
  WardManagement: {
    Bed: {
      save: 'bed/save',
      get: 'bed/get/',
      all: 'bed/all/',
      allByWardId: 'bed/allByWardId/',
      updateBedOccupancy: 'bed/UpdateBedOccupancy',
      delete: 'bed/delete/'
    },
    HospitalBlock: {
      save: 'hospitalBlock/save',
      get: 'hospitalBlock/get/',
      all: 'hospitalBlock/all',
      delete: 'hospitalBlock/delete/'
    },
    HospitalFloor: {
      save: 'hospitalFloor/save',
      get: 'hospitalFloor/get/',
      all: 'hospitalFloor/all/',
      allByBlockId: 'hospitalFloor/allByBlockId/',
      allByBlockName: 'hospitalFloor/allByBlockName/',
      delete: 'hospitalFloor/delete/'
    },
    PatientBedMap: {
      save: 'patientBedMap/save',
      get: 'patientBedMap/get/',
      all: 'patientBedMap/all/',
      allByPatientIdId: 'patientBedMap/allByPatientId/',
      getByPatientBookingId: 'patientBedMap/getByPatientBookingId/',
      delete: 'patientBedMap/delete/'
    },
    Ward: {
      save: 'ward/save',
      get: 'ward/get/{id}',
      all: 'ward/all/',
      allByFloorId: 'ward/allByFloorId/',
      allByFloorName: 'ward/allByFloorName/',
      delete: 'ward/delete/{id}'
    },
    OperationTheater: {
      save: 'operationTheater/save',
      get: 'operationTheater/get/{id}',
      all: 'operationTheater/all',
      allByFloorId: 'operationTheater/allByFloorId/',
      delete: 'operationTheater/delete/{id}'
    },
    OperationTheaterPatientMap: {
      save: 'operationTheaterPatientMap/save',
      get: 'operationTheaterPatientMap/get/{id}',
      all: 'operationTheaterPatientMap/all/',
      allByPatientIdId: 'operationTheaterPatientMap/allByPatientId/',
      getByPatientBookingId: 'operationTheaterPatientMap/getByPatientBookingId/',
      delete: 'operationTheaterPatientMap/delete/{id}'
    }
  },
  PatientBills: {
    intrimBills: {
      save: 'patientIntrimBills/save',
      get: 'patientIntrimBills/get/',
      getAll: 'patientIntrimBills/all/',
      billReport: 'patientIntrimBills/billReport?fromDate=',
      delete: 'patientIntrimBills/delete/'
    },
    dischargeBillMaster: {
      save: 'DischargeBillMaster/save',
      get: 'DischargeBillMaster/get/',
      getAll: 'DischargeBillMaster/all/{filterBy}?value=',
      delete: 'DischargeBillMaster/delete/'
    },
    dischargeBillDetails: {
      save: 'DischargeBillDetails/save',
      get: 'DischargeBillDetails/get/',
      getAll: 'DischargeBillDetails/all/',
      delete: 'DischargeBillDetails/delete/'
    }
  },
  ApplicationDashboard: {
    Dashboard: {
      getInPatientInfo: 'dashboard/getInPatientInfo/',
      getOutPatientInfo: 'dashboard/getOutPatientInfo/',
      getRegisteredPatients: 'dashboard/getRegisteredPatients',
      getPatientByCategory: 'dashboard/getPatientByCategory/',
      getOgPatient: 'dashboard/getOgPatient/',
      getMedicalBillingInfo: 'dashboard/getMedicalBillingInfo/',
      getLabBillingInfo: 'dashboard/getLabBillingInfo/',
      getScheduledSurgeyInfo: 'dashboard/getScheduledSurgeyInfo/',
      getAvailableBedInfo: 'dashboard/getAvailableBedInfo/',
      getNewAdmissionsInfo: 'dashboard/getNewAdmissionsInfo/',
      getMtpInfo: 'dashboard/getMtpInfo/',
      getExpiredMedicineInfo: 'dashboard/getExpiredMedicineInfo/'
    }
  },
  UtilityManagement: {
    UtilityMaster: {
      get: 'utilityServiceMaster/get/',
      getAll: 'utilityServiceMaster/all',
      save: 'utilityServiceMaster/save',
      delete: 'utilityServiceMaster/delete/'
    },
    UtilityService: {
      get: 'utilityService/get/',
      getAll: 'utilityService/all',
      save: 'utilityService/save',
      delete: 'utilityService/delete/'
    }
  },
  AppointmentScheduler: {
    get: 'AppointmentScheduler/get/',
    getAll: 'AppointmentScheduler/all?date=',
    save: 'AppointmentScheduler/save',
    delete: 'AppointmentScheduler/delete/'
  }
};
