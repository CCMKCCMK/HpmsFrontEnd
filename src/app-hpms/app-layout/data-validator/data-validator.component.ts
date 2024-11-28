import { Component, OnInit } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { LabManagementService } from 'app-hpms/app-admin/laboratory-management/services/laboratory-management.service';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';
import { DrugDosageService } from 'app-hpms/app-billing/services/drug-dosage.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { RootROUTES } from 'app-hpms/constants/route.constant';
import { PermissionService } from 'app-hpms/services/permission.service';
import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'hpms-data-validator',
  templateUrl: './data-validator.component.html',
  styleUrls: ['./data-validator.component.scss'],
  providers: [PharmacyManagementService, LabManagementService, DrugDosageService]
})
export class DataValidatorComponent implements OnInit {
  private masterDataRoute = RootROUTES[1]?.path;
  private predefinedData = [
    {
      name: 'Hospital Details',
      hasData: true,
      id: 'hm',
      description: 'Required to display hospital details on prescription',
      path: 'hospitalDetail'
    },
    {
      name: 'Pharmacy Details',
      hasData: true,
      id: 'pd',
      description: 'Required to display pharmacy details on medical bill',
      path: 'pharmacyDetail'
    },
    {
      name: 'Laboratory Details',
      hasData: true,
      id: 'ld',
      description: 'Required to display laboratory details on laboratory bill',
      path: 'laboratoryDetail'
    },
    { name: 'Drug Dosage', hasData: true, id: 'dd', description: 'Required to create new drug', path: 'prescriptionManagement' }
  ];
  private _opened = false;
  constructor(
    private hospitalManagementService: HospitalManagementService,
    private pharmacyManagementService: PharmacyManagementService,
    private labManagementService: LabManagementService,
    private drugDosageService: DrugDosageService,
    private helperService: HelperService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    forkJoin([this.hospitalReq, this.pharmacyData, this.laboratoryData, this.drugDosageService.getAll()]).subscribe(datas => {
      if (datas) {
        this.predefinedData[0].hasData = datas[0] !== undefined;
        this.predefinedData[1].hasData = datas[1] && datas[1].length > 0;
        this.predefinedData[2].hasData = datas[2] && datas[2].length > 0;
        this.predefinedData[3].hasData = datas[3] && datas[3].length > 0;
      }
    });
  }
  get requiredDatas() {
    const hasData = this.predefinedData.filter(x => !x.hasData);
    return hasData && hasData.length > 0 ? this.predefinedData : [];
  }
  get opened() {
    this._opened = this.predefinedData.some(x => !x.hasData);
    return !this.permissionService?.isPatient && this._opened;
  }
  private get hospitalReq() {
    return this.helperService?.appGeneralSettings?.hasHospital ? this.hospitalManagementService.get(0) : of({});
  }
  private get pharmacyData() {
    return this.helperService?.appGeneralSettings?.hasPharmacy ? this.pharmacyManagementService.getAll() : of([{}]);
  }
  private get laboratoryData() {
    return this.helperService?.appGeneralSettings?.hasLaboratory ? this.labManagementService.getAll() : of([{}]);
  }
  close() {
    this._opened = false;
    this.helperService.redirectToURL(this.masterDataRoute + GlobalConstant.hpmsLayout + '/adminHome');
  }
}
