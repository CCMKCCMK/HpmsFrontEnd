import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { MedicalTestService } from './services/medical-test.service';
import { LabMedicalTests } from './model/lab-medical-tests';
import { MedicalTestConstants } from './constants/medical-test-constants';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, filter } from 'rxjs/operators';

@Component({
  selector: 'hpms-view-medical-tests',
  templateUrl: './view-medical-tests.component.html',
  styleUrls: ['./view-medical-tests.component.scss'],
  providers: [MedicalTestService]
})
export class ViewMedicalTestsComponent extends BaseFields implements OnInit {
  allGridData: LabMedicalTests[] = [];
  editItem: LabMedicalTests = <LabMedicalTests>{};
  private _displayModal = false;
  constructor(private medicalTestService: MedicalTestService, private confirmDialogService: ConfirmDialogService) {
    super();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as LabMedicalTests;
    if (selectedRow.action === MedicalTestConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(MedicalTestConstants.message.confirmation.deleteHeader, MedicalTestConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.medicalTestService.deleteMedicalTest(this.editItem.testId))
        )
        .subscribe(() => this.loadMedicalTest());
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew) {
    if (isNew) {
      this.editItem = <LabMedicalTests>{};
    }
    setTimeout(() => {
      this._displayModal = true;
    }, 300);
  }
  ngOnInit() {
    this.defineGridConfig();
    this.loadMedicalTest();
  }
  onModalClose() {
    this._displayModal = false;
    this.loadMedicalTest();
  }
  private defineGridConfig() {
    this.medicalTestService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewMedicalTest.columnConfig;
      }
    });
  }
  get displayModal() {
    return this._displayModal;
  }
  loadMedicalTest() {
    this.allGridData = [];
    this.medicalTestService.loadAllMedicalTest().subscribe(req => {
      this.allGridData = req;
    });
  }
}
