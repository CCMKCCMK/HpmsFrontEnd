import { Component, OnInit } from '@angular/core';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { HospitalWardService } from 'app-hpms/app-ward-bed-management/ward/services/hospital-ward.service';
import { HospitalBedService } from '../services/hospital-bed.service';

@Component({
  selector: 'hpms-edit-bed',
  templateUrl: './edit-bed.component.html',
  styleUrls: ['./edit-bed.component.scss'],
  providers: [HospitalBedService, HospitalBlockService, HospitalFloorService, HospitalWardService]
})
export class EditBedComponent implements OnInit {
  constructor(
    private hospitalBlockService: HospitalBlockService,
    private hospitalFloorService: HospitalFloorService,
    private hospitalWardService: HospitalWardService,
    private hospitalBedService: HospitalBedService
  ) {}

  ngOnInit(): void {}
}
