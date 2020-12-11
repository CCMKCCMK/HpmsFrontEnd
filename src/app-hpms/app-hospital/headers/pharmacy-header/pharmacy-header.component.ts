import { Component, OnInit } from '@angular/core';
import { PharmacyRegistration } from 'app-hpms/app-admin/pharmacy-management/model/pharmacy-registration.model';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';

@Component({
  selector: 'hpms-pharmacy-header',
  templateUrl: './pharmacy-header.component.html',
  styleUrls: ['./pharmacy-header.component.scss'],
  providers: [PharmacyManagementService]
})
export class PharmacyHeaderComponent implements OnInit {
  showHeader = false;
  pharmacyDetails: PharmacyRegistration = <PharmacyRegistration>{};
  constructor(private pharmacyManagementService: PharmacyManagementService) {}

  ngOnInit() {
    this.showHeader = false;
    this.pharmacyManagementService.getAll().subscribe((res) => {
      this.pharmacyDetails = res[0];
      this.showHeader = true;
    });
  }
  get displayHeader() {
    return this.showHeader;
  }
}
