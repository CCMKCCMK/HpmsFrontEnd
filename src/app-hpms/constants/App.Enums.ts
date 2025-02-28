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
  StaffNurse = 'Staff',
  Reception = 'Receiption',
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
  dischargeDate = 31,
  patientUniqueId = 32,
  notUploadedCaseSheet = 33,
  allPatients = 34,
  orderDate = 35,
  OrderId = 36
}
export enum ConfirmDialogResponse {
  ok = 'ok',
  cancel = 'cancel'
}
export enum HttpStatusCodes {
  NotFound = 404,
  ServiceNotAvailable = 0,
  InvalidPassword = 3,
  PreConditionFailed = 4
}
export enum RoutePaths {
  medicalBilling = 'medicalBilling',
  laboratoryBill = 'laboratoryBill',
  patientRegistration = 'patientRegistration',
  patientBooking = 'patientBooking',
  adminHome = 'hpmsAdmin',
  hospitalDetail = 'hospitalDetail',
  pharmacyDetail = 'pharmacyDetail',
  laboratoryDetail = 'laboratoryDetail',
  drugDosage = 'drugDosage',
  drugFrequency = 'drugFrequency',
  diagnosis = 'diagnosis',
  billEntity = 'billEntity',
  vendorManagement = 'vendorManagement',
  prescription = 'prescription',
  drugs = 'drugs',
  pharmacyStock = 'pharmacyStock',
  medicalTest = 'medicalTest',
  reportDesignerMaster = 'reportDesignerMaster',
  reportDesignerDetails = 'reportDesignerDetails',
  upermissionHome = 'upermissionHome',
  rpermissionHome = 'rpermissionHome',
  userScreenPermission = 'userScreenPermission',
  roleScreenPermission = 'roleScreenPermission',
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
  purchaseReceipt = 'purchaseReceipt',
  textEditorReport = 'textEditorReport',
  doctorHome = 'doctorHome',
  doctorSchedule = 'doctorSchedule',
  labTestBooking = 'labTestBooking',
  labTestBookingQueue = 'labTestBookingQueue',
  manageInPatient = 'manageInPatient',
  manageInPatientMtp = 'patientMtpReports',
  patientIntrimBill = 'patientIntrimBill',
  patientIntrimReport = 'patientIntrimReport',
  wardHome = 'wardHome',
  operationTheater = 'operationTheater',
  availablePatients = 'availablePatients',
  dischargeBill = 'dischargeBill',
  critialIllness = 'critialIllness'
}
export enum QrCodeConfig {
  dataOccurance = 50,
  qrCodePatientPrefix = 'HPMSPTQR',
  qrCodeFileName = 'VIGO-QR-Codes.pdf'
}
export enum QrCodeScannerType {
  PatientBooking = 'PatientBooking',
  PatientHistory = 'PatientHistory'
}
export enum AppointmentStatus {
  Confirmed = 'confirmed',
  Inprogress = 'inprogress',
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
  EstSlashSeperated = 'MM/DD/YYYY',
  ESTYYY = 'yyyy-MM-dd',
  ESTWithTime = 'MM-dd-yyyy HH:mm:ss'
}
export enum PatientUserCredentails {
  UserNameSuffix = '@hpms.com',
  DefaultPasswordPrefix = 'Hpms@',
  DefaultPasswordSuffix = '!'
}
export enum UserActions {
  Create = 'create',
  Edit = 'edit',
  Delete = 'delete'
}
export enum PatientIdTypes {
  PAN,
  VOTERSID,
  AADHAR,
  OFFICEIDCARD,
  FAMILYCARD,
  DRIVINGLICENSE,
  PASSPORT
}
