import { Component, OnInit } from '@angular/core';
import { LabRegistration } from 'app-hpms/app-admin/laboratory-management/model/lab-registration.model';
import { LabManagementService } from 'app-hpms/app-admin/laboratory-management/services/laboratory-management.service';

@Component({
  selector: 'hpms-laboratoy-header',
  templateUrl: './laboratoy-header.component.html',
  styleUrls: ['./laboratoy-header.component.scss'],
  providers: [LabManagementService]
})
export class LaboratoyHeaderComponent implements OnInit {
  showHeader = false;
  laboratoryDetails: LabRegistration = <LabRegistration>{};
  constructor(private labManagementService: LabManagementService) {}

  ngOnInit() {
    this.showHeader = false;
    this.labManagementService.getAll().subscribe((res) => {
      this.laboratoryDetails = res[0];
      this.showHeader = true;
    });
  }
  get displayHeader() {
    return this.showHeader;
  }
}
