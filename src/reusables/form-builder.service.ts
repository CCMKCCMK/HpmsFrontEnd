import { Injectable } from '@angular/core';
import { UntypedFormBuilder, Validators, UntypedFormGroup } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class HpmsFormBuilderService {
  constructor(private formBuilder: UntypedFormBuilder) {}
  getDrugForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      drugId: [0],
      drugName: ['', [Validators.required]],
      manufactureDate: ['', [Validators.required]],
      expiryDate: ['', [Validators.required]],
      orderDate: ['', [Validators.required]],
      buyingPrice: [0, [Validators.required]],
      sellingPrice: [0, [Validators.required]],
      availableOrder: [1],
      newOrder: [0],
      vendorid: [0],
      rackNumber: ['', [Validators.required]],
      batchno: ['', [Validators.required]]
    });
    return formGroup;
  }
  getOnlineBookingForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      patientPhone: [''],
      bookingstatus: ['', [Validators.required]],
      appointmentdate: ['', [Validators.required]],
      consultingfee: [50, Validators.min(10)],
      diseaseid: [''],
      doctortoconsult: ['', [Validators.required]],
      patientToken: ['', [Validators.required]],
      generalinstruction: [''],
      height: [''],
      weight: [''],
      pr: [''],
      temprature: [''],
      bp: [''],
      spo2: [''],
      isInPatient: [false],
      consultingroom: [''],
      dischargedate: ['']
    });
    return formGroup;
  }
  getLaboratoryBillForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      billName: ['', [Validators.required]],
      contact: ['', [Validators.required, Validators.pattern('[0-9 ]{10}')]],
      discountAmount: [0],
      paidAmount: [0, [Validators.required]],
      prescribedDoctor: ['', [Validators.required]],
      laboratoryBillingDetails: this.formBuilder.array([])
    });
    return formGroup;
  }

  getMedicalBillForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      billName: ['', [Validators.required]],
      contact: ['', [Validators.required, Validators.pattern('[0-9 ]{10}')]],
      discounPercentage: [0],
      paidAmount: [0, [Validators.required]],
      prescribedDoctor: ['', [Validators.required]],
      medicalBillingDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getMedicalTestForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      testName: ['', [Validators.required]],
      displayName: ['', [Validators.required]],
      sellingPrice: ['', [Validators.required]],
      normalValue: ['', [Validators.required]]
    });
    return formGroup;
  }
  getPrescriptionForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientId: ['', [Validators.required]],
      doctorName: [''],
      patientPhone: [''],
      doctorsPrescriptionDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getPrescriptionTemplateForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      isActive: ['', [Validators.required]],
      prescriptionTemplateDetails: this.formBuilder.array([])
    });
    return formGroup;
  }
  getStateForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      stateId: [''],
      name: ['', [Validators.required]],
      city: ['', [Validators.required]]
    });
    return formGroup;
  }
  getCityForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      cityId: [''],
      name: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalRegistrationForm(): UntypedFormGroup {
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
      certification: [''],
      gST: ['']
    });
    return formGroup;
  }
  getPharmacyRegistrationForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      name: ['', [Validators.required]],
      address: ['', [Validators.required]],
      stateId: [''],
      cityId: [''],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required]],
      gST: ['']
    });
    return formGroup;
  }
  getLaboratoryRegistrationForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      labName: ['', [Validators.required]],
      labAddress: ['', [Validators.required]],
      stateId: [''],
      cityId: [''],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required]],
      gST: ['']
    });
    return formGroup;
  }
  getTaxMasterForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      taxName: ['', [Validators.required]],
      taxDescription: ['', [Validators.required]],
      percentage: ['', [Validators.required]],
      isActive: ['', [Validators.required]]
    });
    return formGroup;
  }
  getPatientRegistrationFrom(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientname: ['', [Validators.required]],
      dob: [''],
      age: [0.0],
      patientaddress: ['', [Validators.required]],
      contact: ['', [Validators.required, Validators.pattern('[0-9 ]{10}')]],
      patientemailid: [''],
      gender: ['', [Validators.required]],
      customid: [''],
      patientPassword: [''],
      idProof: [''],
      idType: [''],
      profession: [''],
      allergicMedicines: [''],
      mainComplaints: [''],
      referedBy: [''],
      pregnant: [''],
      nursingChild: [''],
      familyPhysician: [''],
      familyPhysicianPhone: ['']
    });
    return formGroup;
  }
  getDosageForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      dosagePower: ['', [Validators.required]]
    });
    return formGroup;
  }
  getBillEntityTypeConfigForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      entitytype: ['', [Validators.required]],
      charge: [0, [Validators.required]],
      sGstPercent: [0],
      cGstPercent: [0],
      isdeleted: [false, [Validators.required]]
    });
    return formGroup;
  }
  getDrugFrequencyForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      frequency: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalMasterForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      reportid: ['', [Validators.required]],
      reportName: ['', [Validators.required]],
      reportDesription: ['', [Validators.required]],
      reportContent: ['', [Validators.required]],
      isActive: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalReportDetailsForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      reportdetid: ['', [Validators.required]],
      reportid: ['', [Validators.required]],
      name: ['', [Validators.required]],
      title: ['', [Validators.required]],
      contact: ['', [Validators.required, Validators.pattern('[0-9 ]{10}')]],
      email: [''],
      reportInputValue: [''],
      reportContent: ['', [Validators.required]]
    });
    return formGroup;
  }
  getMedicalBillTemplateForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      medicallBillDetailTemplates: this.formBuilder.array([])
    });
    return formGroup;
  }
  getLaboratoryBillTemplateForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      laboratoryBillDetailTemplates: this.formBuilder.array([])
    });
    return formGroup;
  }
  getVendorForm(): UntypedFormGroup {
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
      contact: ['', Validators.pattern('[0-9 ]{10}')],
      description: [''],
      patientCsUniqId: [''],
      fileDate: ['', [Validators.required]],
      dob: [''],
      age: [''],
      sex: ['', [Validators.required]],
      address: [''],
      district: [''],
      state: [''],
      height: [''],
      weight: [''],
      patientAddictedTo: [''],
      allergicTo: [''],
      service: ['']
    });
    return formGroup;
  }

  getPatientCaseSheetDetailsForm() {
    const formGroup = this.formBuilder.group({
      name: ['', [Validators.required]],
      csid: [0],
      csdid: [0],
      notes: [''],
      leafDate: [''],
      uploadDate: ['', [Validators.required]]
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
      loginEmailId: [0, [Validators.required]],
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
      comments: [''],
      totalquantity: [0],
      subtotal: [0],
      taxPercent: [0],
      tax: [0],
      grandTotal: [0],
      shippingcharge: [0],
      othercharges: [0],
      freecount: [0],
      discountpercent: [0],
      discountvalue: [0]
    });
    return formGroup;
  }
  getPurchaseDetails() {
    const formGroup = this.formBuilder.group({
      batchno: ['', [Validators.required]],
      detailid: [0],
      poid: [0],
      drugid: [0, [Validators.required]],
      drugname: [''],
      orderdate: ['', [Validators.required]],
      manufacturedate: [''],
      expirydate: ['', [Validators.required]],
      isexpired: [''],
      quantity: [0.0, [Validators.required]],
      unitprice: [0.0],
      conversionfactor: ['', [Validators.required]],
      breakupprice: [''],
      mrp: ['', [Validators.required]],
      rackNumber: ['', [Validators.required]],
      hsn: [''],
      dosagepower: [''],
      freecount: [''],
      discountpercent: [''],
      discountvalue: [''],
      gstPercent: [0, [Validators.required]],
      totalPrice: [''],
      gstValue: [0, [Validators.required]],
      amount: ['']
    });
    return formGroup;
  }
  getRichTextReportTemplateForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      rtid: [0],
      templatename: ['', [Validators.required]],
      htmlstring: ['', [Validators.required]]
    });
    return formGroup;
  }
  getRichTextReportForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      rtid: [0],
      reportname: ['', [Validators.required]],
      contact: ['', [Validators.required, Validators.pattern('[0-9 ]{10}')]],
      htmlstring: ['', [Validators.required]]
    });
    return formGroup;
  }
  getChangePasswordForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      password: ['', [Validators.required]],
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]]
    });
    return formGroup;
  }
  getHospitalSupportedServiceForm() {
    const formGroup = this.formBuilder.group({
      srid: [''],
      servicename: ['', [Validators.required]],
      fees: ['']
    });
    return formGroup;
  }
  getDoctorForm() {
    const formGroup = this.formBuilder.group({
      docid: [''],
      name: ['', [Validators.required]],
      qualification: ['', [Validators.required]],
      loginEmailId: ['', [Validators.required]],
      contact: ['', [Validators.required, Validators.pattern('[0-9 ]{10}')]],
      specilization: ['', [Validators.required]],
      regno: ['', [Validators.required]],
      isactive: [false, [Validators.required]],
      fee: [50, [Validators.required]]
    });
    return formGroup;
  }
  getDoctorScheduleForm() {
    const formGroup = this.formBuilder.group({
      id: [0],
      name: ['', [Validators.required]],
      scheduledescription: [''],
      scheduledon: [''],
      sendremainder: ['']
    });
    return formGroup;
  }
  getDoctorServiceMapForm() {
    const formGroup = this.formBuilder.group({
      dsrid: [0],
      docid: [''],
      srid: [''],
      fees: ['']
    });
    return formGroup;
  }
  getPatientLabTestBookingForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      bookingstatus: ['', [Validators.required]],
      appointmentdate: ['', [Validators.required]],
      testfee: [50, Validators.min(10)],
      cubical: ['', [Validators.required]],
      doctortoconsult: ['', [Validators.required]],
      generalinstruction: ['']
    });
    return formGroup;
  }
  getInPatientDoctorMapForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      scheduledescription: [''],
      dsrid: ['', [Validators.required]],
      scheduletime: ['', [Validators.required]]
    });
    return formGroup;
  }
  getInPatientLabMapForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      testname: [''],
      findings: ['', [Validators.required]],
      reportdate: [''],
      isavailable: ['']
    });
    return formGroup;
  }
  getInPatientRadiologyMapForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      reportname: [''],
      findings: [''],
      reportdate: [''],
      isavailable: ['']
    });
    return formGroup;
  }
  getInPatientScheduleForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      admissiondate: [''],
      diagnosis: [''],
      findings: [''],
      summary: [''],
      surgeryprocedure: [''],
      dischargedate: [''],
      isdischarged: [''],
      predecitedbillamount: [''],
      finalbillamount: ['']
    });

    return formGroup;
  }
  getOutPatientScheduleForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      patientid: [''],
      summary: [''],
      nextVisit: [''],
      remainderInDays: ['']
    });

    return formGroup;
  }
  getInPatientMtpForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      dateofmtp: [''],
      gestationalge: [''],
      medicalpracticenor: [''],
      nameofscancenter: [''],
      nooflivingchild: [''],
      patientnameandaddress: [''],
      reasonformtp: [''],
      secondopinionpracticenor: ['']
    });
    return formGroup;
  }
  getHospitalBlockForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      blockid: [0],
      blockname: ['']
    });
    return formGroup;
  }
  getHospitalFloorForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      floorid: [0],
      floorname: [''],
      maxwards: [1],
      isActive: [true]
    });
    return formGroup;
  }
  getHospitalWardForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      wardid: [0],
      wardname: [''],
      wardtype: [''],
      maxbeds: [0],
      chargeperday: [250],
      isActive: [true]
    });
    return formGroup;
  }
  getHospitalBedForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      bedid: [0],
      bedno: [''],
      wardid: [0],
      maxbeds: [''],
      bedtype: [''],
      chargeperday: [''],
      isActive: [true]
    });
    return formGroup;
  }
  getOperationTheaterForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      optid: [0],
      theatername: ['']
    });
    return formGroup;
  }
  getPatientOperationTheaterMapForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      surgerytime: [''],
      surgeryEndtime: [''],
      shiftedToWard: [false],
      surgeryProcedure: [''],
      surgeryFinished: [false]
    });
    return formGroup;
  }
  getPatientBedMapForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      chargeperday: [250],
      isvaccated: [false],
      occupieddate: [''],
      vaccateddate: [''],
      usecustomecharge: [false]
    });

    return formGroup;
  }
  getInPatientNurseMapForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      scheduletime: [''],
      scheduledhours: [''],
      workshift: [''],
      schedulendtime: [''],
      notes: [''],
      patientMedicineSchedules: this.formBuilder.array([])
    });
    return formGroup;
  }
  getDischargeBillMaster() {
    const formGroup = this.formBuilder.group({
      id: [0, [Validators.required]],
      patientId: ['', [Validators.required]],
      bookingId: [0, [Validators.required]],
      insuranceProvider: [''],
      insuranceRefNumber: [''],
      insuranceProviderContact: [''],
      insuranceTransactionId: [''],
      billNumber: [''],
      billDate: ['', [Validators.required]],
      admissionDate: [''],
      dischargeDate: [''],
      billAmount: [0],
      paidAmount: [0],
      transactionRef: [''],
      insuranceAmount: [0],
      discountPercent: [0],
      discountAmount: [0],
      billAmountWithDiscount: [0]
    });
    return formGroup;
  }
  getDischargeBillDetails() {
    const formGroup = this.formBuilder.group({
      id: [0],
      itemDate: ['', [Validators.required]],
      masterId: [0],
      particulars: [''],
      quantity: [1, [Validators.required]],
      rate: [0, [Validators.required]],
      discountPercent: [0],
      subTotal: ['']
    });
    return formGroup;
  }

  getPatientInterimBillForm(): UntypedFormGroup {
    const formGroup = this.formBuilder.group({
      pbid: [0],
      patientid: [0],
      bookingId: [0],
      etid: [0, [Validators.required]],
      quantity: [1, [Validators.required]],
      price: [0],
      discountAmount: [0],
      amount: [0],
      paidAmount: [0],
      bookingdate: ['']
    });
    return formGroup;
  }
  getPoPaymentForm() {
    const formGroup = this.formBuilder.group({
      paymentDate: ['', [Validators.required]],
      paymentId: [''],
      poId: [''],
      paidAmount: [0],
      description: [''],
      uploadPath: ['']
    });
    return formGroup;
  }
  getUtilityMasterForm() {
    const formGroup = this.formBuilder.group({
      id: [0],
      serviceType: ['', [Validators.required]],
      serviceDescription: ['']
    });
    return formGroup;
  }
  getUtilityServicesForm() {
    const formGroup = this.formBuilder.group({
      id: [0],
      billDate: ['', [Validators.required]],
      masterId: [''],
      isPaid: [''],
      mobileNumber: ['', [Validators.required]],
      name: ['', [Validators.required]],
      remainderInDays: [''],
      serviceNumber: [''],
      serviceRegisteredName: ['']
    });
    return formGroup;
  }
  getOnGoingTreatment() {
    const formGroup = this.formBuilder.group({
      id: [0],
      name: ['', [Validators.required]],
      description: [''],
      isActive: [true]
    });
    return formGroup;
  }

  getAppointmentSchedulerService() {
    const formGroup = this.formBuilder.group({
      id: [0],
      date: ['', [Validators.required]],
      time: [''],
      recurrenceType: [''],
      // interval: [''],
      untilDate: [''],
      appointmentType: [''],
      appointmentStatus: ['', [Validators.required]],
      patientId: [''],
      doctorId: [''],
      description: ['']
    });
    return formGroup;
  }
}
