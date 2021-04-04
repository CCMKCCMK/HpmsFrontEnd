import { Injectable } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class HpmsFormBuilderService {
  constructor(private formBuilder: FormBuilder) {}
  getDrugForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      drugName: ['', [Validators.required]],
      manufactureDate: ['', [Validators.required]],
      expiryDate: ['', [Validators.required]],
      orderDate: ['', [Validators.required]],
      buyingPrice: ['', [Validators.required]],
      sellingPrice: ['', [Validators.required]],
      orderCount: [0, [Validators.min(1)]],
      rackNumber: ['', [Validators.required]],
      vendorid: [''],
      baseorder: [0, [Validators.min(1)]],
      strength: [''],
      dosagepower: [''],
      conversionfactor: ['', [Validators.required, Validators.min(1)]],
      freecount: ['', [Validators.required]],
      newFreecount: ['', [Validators.required]],
      discountpercent: ['', [Validators.required]],
      discountvalue: ['', [Validators.required]],
      batchno: ['', [Validators.required]]
    });
    return formGroup;
  }
  getOnlineBookingForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      bookingstatus: ['', [Validators.required]],
      appointmentdate: ['', [Validators.required]],
      consultingfee: ['', Validators.min(10)],
      diseaseid: ['', [Validators.required]],
      doctortoconsult: ['', [Validators.required]],
      dischargedate: [''],
      generalinstruction: ['']
    });
    return formGroup;
  }
  getLaboratoryBillForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      billName: ['', [Validators.required]],
      contact: ['', [Validators.required]],
      laboratoryBillingDetails: this.formBuilder.array([])
    });
    return formGroup;
  }

  getMedicalBillForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      billName: ['', [Validators.required]],
      contact: ['', [Validators.required]],
      medicalBillingDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getMedicalTestForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      testName: ['', [Validators.required]],
      displayName: ['', [Validators.required]],
      sellingPrice: ['', [Validators.required]],
      normalValue: ['', [Validators.required]]
    });
    return formGroup;
  }
  getPrescriptionForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      patientId: ['', [Validators.required]],
      doctorName: [''],
      consultingFee: ['', [Validators.required]],
      nextVisit: [''],
      generalInstruction: [''],
      pr: [''],
      temprature: [''],
      bp: [''],
      spo2: [''],
      doctorsPrescriptionDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getPrescriptionTemplateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      isActive: ['', [Validators.required]],
      prescriptionTemplateDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getStateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      stateId: [''],
      name: ['', [Validators.required]],
      city: ['', [Validators.required]]
    });
    return formGroup;
  }
  getCityForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      cityId: [''],
      name: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalRegistrationForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      hospitalId: [''],
      hospitalName: ['', [Validators.required]],
      managedBy: ['', [Validators.required]],
      isoCertified: [''],
      hospitalAddress: ['', [Validators.required]],
      state: [''],
      city: [''],
      contact: ['', [Validators.required]],
      emailId: ['', [Validators.required]],
      quote1: [''],
      quote2: [''],
      isActive: ['', [Validators.required]],
      certification: ['']
    });
    return formGroup;
  }
  getPharmacyRegistrationForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      name: ['', [Validators.required]],
      address: ['', [Validators.required]],
      stateId: [''],
      cityId: [''],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required]]
    });
    return formGroup;
  }
  getLaboratoryRegistrationForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      labName: ['', [Validators.required]],
      labAddress: ['', [Validators.required]],
      stateId: [''],
      cityId: [''],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required]]
    });
    return formGroup;
  }
  getTaxMasterForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      taxName: ['', [Validators.required]],
      taxDescription: ['', [Validators.required]],
      percentage: ['', [Validators.required]],
      isActive: ['', [Validators.required]]
    });
    return formGroup;
  }
  getPatientRegistrationFrom(): FormGroup {
    const formGroup = this.formBuilder.group({
      patientname: ['', [Validators.required]],
      dob: [''],
      age: [''],
      patientaddress: ['', [Validators.required]],
      contact: ['', [Validators.required]],
      patientemailid: [''],
      gender: ['', [Validators.required]],
      customid: ['']
    });
    return formGroup;
  }
  getDosageForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      dosagePower: ['', [Validators.required]]
    });
    return formGroup;
  }
  getDrugFrequencyForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      frequency: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalMasterForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      reportid: ['', [Validators.required]],
      reportName: ['', [Validators.required]],
      reportDesription: ['', [Validators.required]],
      reportContent: ['', [Validators.required]],
      isActive: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalReportDetailsForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      reportdetid: ['', [Validators.required]],
      reportid: ['', [Validators.required]],
      name: ['', [Validators.required]],
      title: ['', [Validators.required]],
      contact: ['', [Validators.required]],
      email: [''],
      reportInputValue: [''],
      reportContent: ['', [Validators.required]]
    });
    return formGroup;
  }
  getMedicalBillTemplateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      medicallBillDetailTemplates: this.formBuilder.array([])
    });
    return formGroup;
  }
  getLaboratoryBillTemplateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      laboratoryBillDetailTemplates: this.formBuilder.array([])
    });
    return formGroup;
  }
  getVendorForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      vendorname: ['', [Validators.required]],
      isactive: [''],
      vendorphone: ['', [Validators.required]],
      vendoraddress: ['', [Validators.required]],
      vendornotes: ['']
    });
    return formGroup;
  }
  getInventoryTypeForm() {
    const formGroup = this.formBuilder.group({
      name: ['', [Validators.required]]
    });
    return formGroup;
  }
  getInventoryForm() {
    const formGroup = this.formBuilder.group({
      itemname: ['', [Validators.required]],
      ivytypeid: [''],
      buyingprice: [''],
      manufacturigdate: [''],
      warrentyperiod: [''],
      guarretyperiod: [''],
      vendorid: [''],
      isfaulted: [''],
      faulteddate: [''],
      repairsolution: [''],
      description: [''],
      invoicepath: ['']
    });
    return formGroup;
  }

  getLicenseRegistrationForm() {
    const formGroup = this.formBuilder.group({
      licensename: ['', [Validators.required]],
      hpmlid: [0],
      issuingauthority: [''],
      renewaldate: [''],
      remainderdays: [''],
      isrenewed: [false],
      scanimagepath: ['']
    });
    return formGroup;
  }
  getPatientCaseSheetForm() {
    const formGroup = this.formBuilder.group({
      name: ['', [Validators.required]],
      csid: [0],
      patientid: [''],
      contact: [''],
      description: ['']
    });
    return formGroup;
  }
  getSchedulerConfigForm() {
    const formGroup = this.formBuilder.group({
      shid: [0],
      schedulername: ['', [Validators.required]],
      tomailid: ['', [Validators.required]],
      ccmailid: [''],
      bccmailid: [''],
      mailsubject: ['', [Validators.required]],
      isenabled: ['']
    });
    return formGroup;
  }
  getNotificationConfigForm() {
    const formGroup = this.formBuilder.group({
      ncid: [0],
      notificationname: ['', [Validators.required]],
      notes: ['']
    });
    return formGroup;
  }
  getUserNotificationMapForm() {
    const formGroup = this.formBuilder.group({
      mapid: [0],
      userid: [0, [Validators.required]],
      ncid: [0, [Validators.required]]
    });
    return formGroup;
  }
  getMedicineMasterForm() {
    const formGroup = this.formBuilder.group({
      mid: [0],
      medicinename: ['', [Validators.required]],
      comments: [''],
      isactive: [true]
    });
    return formGroup;
  }
  getPurchaseOrderMaster() {
    const formGroup = this.formBuilder.group({
      poid: [0, [Validators.required]],
      orderid: ['', [Validators.required]],
      vendorid: [0, [Validators.required]],
      orderdate: ['', [Validators.required]],
      comments: ['', [Validators.required]],
      totalquantity: [0, [Validators.required]],
      subtotal: [0, [Validators.required]],
      tax: [0],
      grandTotal: [0],
      shippingcharge: [0],
      othercharges: [0],
      freecount: [0],
      discountpercent: [0],
      discountvalue: [0],
      purchaseOrderDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getRichTextReportTemplateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      rtid: [0],
      templatename: ['', [Validators.required]],
      htmlstring: ['', [Validators.required]]
    });
    return formGroup;
  }
  getRichTextReportForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      rtid: [0],
      reportname: ['', [Validators.required]],
      contact: ['', [Validators.required]],
      htmlstring: ['', [Validators.required]]
    });
    return formGroup;
  }
  getChangePasswordForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      password: ['', [Validators.required]],
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]]
    });
    return formGroup;
  }
}
