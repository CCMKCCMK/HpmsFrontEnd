import { Component, OnInit } from '@angular/core';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { HospitalMaster } from 'app-hpms/app-admin/hospital-management/model/hospital-master.model';

@Component({
  selector: 'hpms-hospital-header',
  templateUrl: './hospital-header.component.html',
  styleUrls: ['./hospital-header.component.scss'],
  providers: [HospitalManagementService]
})
export class HospitalHeaderComponent implements OnInit {
  showHeader = false;
  hospitalDetails: HospitalMaster = <HospitalMaster>{};
  constructor(private hospitalManagementService: HospitalManagementService) {}

  ngOnInit() {
    this.showHeader = false;
    this.hospitalManagementService.get(0).subscribe((res) => {
      this.hospitalDetails = res;
      this.showHeader = true;
    });
  }
  get displayHeader() {
    return this.showHeader;
  }
}
