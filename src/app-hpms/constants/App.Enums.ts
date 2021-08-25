export enum GridAction {
  view = 'view',
  edit = 'edit',
  delete = 'delete'
}
export enum StorageKey {
  UserRole = 'UserRole',
  UserMenu = 'UserMenu',
  UserId = 'UserId',
  UserName = 'UserName',
  IsRootUser = 'IsRootUser'
}
export enum AppRoles {
  Admin = 'Admin',
  Doctor = 'Doctor',
  StaffNurse = 'StaffNurse',
  Reception = 'Reception',
  User = 'User',
  OnlineConsultingUser = 'OnlineConsultingUser',
  OnlineConsultingDoctor = 'OnlineConsultingDoctor'
}

export enum QueryFilterAttribute {
  none = 0,
  mobileno = 1,
  email = 2,
  firstname = 3,
  lastname = 4,
  dob = 5,
  createdDate = 6,
  onlineppatientid = 7,
  patientid = 8,
  prescriptionid = 9,
  drugname = 10,
  racknumber = 11,
  billId = 12,
  appointmentDate = 13,
  customId = 14,
  loadalldrugs = 15,
  name = 16,
  title = 17,
  description = 18,
  templateName = 19,
  daily = 20,
  weekly = 21,
  monthly = 22,
  diagnosis = 23,
  consultingDoctor = 24,
  expiryDate = 25,
  vendorName = 26,
  stock = 27,
  testId = 28,
  id = 29
}
export enum ConfirmDialogResponse {
  ok = 'ok',
  cancel = 'cancel'
}
export enum HttpStatusCodes {
  NotFound = 404
}
export enum RoutePaths {
  medicalBilling = 'medicalBilling',
  laboratoryBill = 'laboratoryBill',
  patientRegistration = 'patientRegistration',
  patientBooking = 'patientBooking',
  adminHome = 'adminHome',
  hospitalDetail = 'hospitalDetail',
  pharmacyDetail = 'pharmacyDetail',
  laboratoryDetail = 'laboratoryDetail',
  prescriptionManagement = 'prescriptionManagement',
  vendorManagement = 'vendorManagement',
  prescription = 'prescription',
  drugs = 'drugs',
  medicalTest = 'medicalTest',
  reportDesignerMaster = 'reportDesignerMaster',
  reportDesignerDetails = 'reportDesignerDetails',
  upermissionHome = 'upermissionHome',
  rpermissionHome = 'rpermissionHome',
  pharmacyReport = 'pharmacyReport',
  laboratoryReport = 'laboratoryReport',
  patientReport = 'patientReport',
  prescriptionTemplate = 'prescriptionTemplate',
  mBillTemplate = 'mBillTemplate',
  lBillTemplate = 'lBillTemplate',
  inventoryHome = 'inventoryhome',
  licenseHome = 'licenseHome',
  caseSheets = 'caseSheets',
  configSettings = 'configSettings',
  purchaseOrder = 'purchaseOrder',
  textEditorReport = 'textEditorReport'
}
export enum QrCodeConfig {
  dataOccurance = 100,
  qrCodePatientPrefix = 'HPMSPTQR',
  qrCodeFileName = 'VIGO-QR-Codes.pdf'
}
export enum QrCodeScannerType {
  PatientBooking = 'PatientBooking',
  PatientHistory = 'PatientHistory'
}
export enum AppointmentStatus {
  Confirmed = 'confirmed',
  Cancelled = 'cancelled',
  Completed = 'completed'
}
export enum FilterInterval {
  Month = 'month',
  Week = 'week',
  Day = 'day'
}
