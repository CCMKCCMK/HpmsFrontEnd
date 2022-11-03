export enum GridAction {
  view = 'view',
  edit = 'edit',
  delete = 'delete'
}
export enum StorageKey {
  UserRole = 'UserRole',
  UserMenu = 'UserMenu',
  UserId = 'UserId',
  LoginUserEmailId = 'LoginUserEmailId',
  UserName = 'UserName',
  IsRootUser = 'IsRootUser',
  GeneralSettings = 'GeneralSettings'
}
export enum AppRoles {
  Admin = 'Admin',
  Doctor = 'Doctor',
  StaffNurse = 'StaffNurse',
  Reception = 'Reception',
  User = 'User',
  OnlineConsultingUser = 'OnlineConsultingUser',
  OnlineConsultingDoctor = 'OnlineConsultingDoctor',
  Patient = 'Patient'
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
  id = 29,
  bookingId = 30,
  dischargeDate = 31
}
export enum ConfirmDialogResponse {
  ok = 'ok',
  cancel = 'cancel'
}
export enum HttpStatusCodes {
  NotFound = 404
}
export enum RoutePaths {
  medicalBilling = 'Medical Billing',
  laboratoryBill = 'Laboratory Billing',
  patientRegistration = 'Patient Registration',
  patientBooking = 'Patient Booking',
  adminHome = 'Admin',
  hospitalDetail = 'Hospital Detail',
  pharmacyDetail = 'Pharmacy Detail',
  laboratoryDetail = 'Laboratory Detail',
  prescriptionManagement = 'Prescription Management',
  vendorManagement = 'Vendor Management',
  prescription = 'Prescription',
  drugs = 'Drugs',
  pharmacyStock = 'Pharmacy Stock',
  medicalTest = 'Medical Test',
  reportDesignerMaster = 'Report Designer Master',
  reportDesignerDetails = 'Report Designer Details',
  upermissionHome = 'User Menu Permission',
  rpermissionHome = 'Role Menu Permission',
  pharmacyReport = 'Pharmacy Report',
  laboratoryReport = 'Laboratory Report',
  patientReport = 'Patient Report',
  prescriptionTemplate = 'Prescription Template',
  mBillTemplate = 'Medical Bill Template',
  lBillTemplate = 'Laboratory Bill Template',
  inventoryHome = 'Inventory',
  licenseHome = 'License Management',
  caseSheets = 'Case Sheets',
  configSettings = 'Config Settings',
  purchaseOrder = 'Purchase Order',
  textEditorReport = 'Text Editor Report',
  doctorManagement = 'Doctor Management',
  doctorSchedule = 'Doctor Schedule',
  labTestBooking = 'Lab Test Booking',
  manageInPatient = 'Manage In Patients',
  manageInPatientMtp = 'Patient MTP Report',
  manageWard = 'Ward Management'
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
export enum AppDateFormatt {
  IST = 'dd-MM-yyyy',
  EST = 'MM-dd-yyyy',
  ESTYYY = 'yyyy-MM-dd',
  ESTWithTime = 'MM/dd/yyyy HH:mm:ss'
}
export enum PrintConfig {
  DefaultFontSize = '8'
}
export enum HpmsAppPrefix {
  PatientIdPrefix = 'PTID',
  MedicalBillPrefix = 'MB',
  LaboratoryBillPrefix = 'LB'
}

export enum PatientUserCredentails {
  UserNameSuffix = '@hpms.com',
  DefaultPasswordPrefix = 'Hpms@',
  DefaultPasswordSuffix = '!'
}
