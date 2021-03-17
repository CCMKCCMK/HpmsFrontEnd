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
      orderCount: [0, [Validators.required]],
      rackNumber: ['', [Validators.required]],
      vendorid: [''],
      baseorder: [0, [Validators.required]],
      strength: ['', [Validators.required]],
      dosagepower: ['', [Validators.required]],
      conversionfactor: ['', [Validators.required]],
      freecount: ['', [Validators.required]],
      newFreecount: ['', [Validators.required]],
      discountpercent: ['', [Validators.required]],
      discountvalue: ['', [Validators.required]]
    });
    return formGroup;
  }
  getOnlineBookingForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      patientid: ['', [Validators.required]],
      bookingstatus: ['', [Validators.required]],
      appointmentdate: ['', [Validators.required]],
      consultingfee: [''],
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
      laboratoryBillingDetails: this.formBuilder.array([
        this.formBuilder.group({
          testId: ['', [Validators.required]],
          testResult: ['', [Validators.required]],
          itemCost: ['', [Validators.required]]
        })
      ])
    });
    return formGroup;
  }

  getMedicalBillForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      billName: ['', [Validators.required]],
      contact: ['', [Validators.required]],
      medicalBillingDetails: this.formBuilder.array([
        this.formBuilder.group({
          drugId: ['', [Validators.required]],
          quantity: ['', [Validators.required]],
          itemCost: ['', [Validators.required]]
        })
      ])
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
      doctorsPrescriptionDetails: this.formBuilder.array([
        this.formBuilder.group({
          drugId: ['', [Validators.required]],
          medicineCount: ['', [Validators.required]],
          frequency: ['', [Validators.required]],
          instructions: ['']
        })
      ])
    });
    return formGroup;
  }
  getPrescriptionTemplateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      isActive: ['', [Validators.required]],
      prescriptionTemplateDetails: this.formBuilder.array([
        this.formBuilder.group({
          drugId: ['', [Validators.required]],
          medicineCount: ['', [Validators.required]],
          frequency: ['', [Validators.required]],
          instructions: ['']
        })
      ])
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
      medicallBillDetailTemplates: this.formBuilder.array([
        this.formBuilder.group({
          drugId: ['', [Validators.required]],
          quantity: ['', [Validators.required]],
          itemCost: ['', [Validators.required]]
        })
      ])
    });
    return formGroup;
  }
  getLaboratoryBillTemplateForm(): FormGroup {
    const formGroup = this.formBuilder.group({
      templateName: ['', [Validators.required]],
      laboratoryBillDetailTemplates: this.formBuilder.array([
        this.formBuilder.group({
          testId: ['', [Validators.required]],
          testResult: ['', [Validators.required]],
          itemCost: ['', [Validators.required]]
        })
      ])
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
      hpmlid: [''],
      issuingauthority: [''],
      renewaldate: [''],
      remainderdays: [''],
      isrenewed: [''],
      scanimagepath: ['']
    });
    return formGroup;
  }
  getPatientCaseSheetForm() {
    const formGroup = this.formBuilder.group({
      name: ['', [Validators.required]],
      csid: [''],
      patientid: [''],
      contact: [''],
      description: ['']
    });
    return formGroup;
  }
}
