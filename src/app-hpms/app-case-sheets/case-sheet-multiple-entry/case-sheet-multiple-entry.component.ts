import { Component, OnInit } from '@angular/core';
import { ExcelTableConfig } from '@shared/custom-controls/excel-table/model/excel-table-config';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientCaseSheetConstant } from '../constants/patient-case-sheet.constant';
import { PatientCaseSheetService } from '../services/patient-case-sheet.service';

@Component({
  selector: 'hpms-case-sheet-multiple-entry',
  templateUrl: './case-sheet-multiple-entry.component.html',
  styleUrls: ['./case-sheet-multiple-entry.component.scss'],
  providers: [PatientCaseSheetService]
})
export class CaseSheetMultipleEntryComponent implements OnInit {
  config: ExcelTableConfig = new ExcelTableConfig();
  noOFRecord: number = 0;
  _displayGrid: boolean = false;
  private editRows: any[] = [];
  constructor(private snackBarService: SnackBarService, private patientCaseSheetService: PatientCaseSheetService) {}

  ngOnInit(): void {
    this.setExcelColumn();
  }
  updateNumerValue($event) {
    if ($event?.target?.value) {
      this.noOFRecord = parseInt($event?.target?.value);
    }
  }
  updateExcelRow() {
    this._displayGrid = false;
    this.editRows = [];
    if (this.noOFRecord > 0) {
      if (this.noOFRecord > 25) {
        this.snackBarService.infoNotification('Case Sheet', 'Please upload only 25 records at a time');
        return;
      }
      const excelRows = [];
      for (let index = 0; index < this.noOFRecord; index++) {
        excelRows.push({
          name: '',
          contact: '',
          description: '',
          patientCsUniqId: '',
          fileDate: '',
          dob: '',
          age: 0,
          sex: '',
          address: '',
          district: '',
          state: '',
          height: 0,
          weight: 0,
          patientAddictedTo: '',
          allergicTo: '',
          service: ''
        });
      }
      this.config.dataSource = excelRows;
      setTimeout(() => {
        this._displayGrid = true;
      }, 500);
    }
  }
  get displayGrid(): boolean {
    return this._displayGrid;
  }
  get hasEditRecord(): boolean {
    return this.editRows?.length > 0;
  }
  editRowsChanged($event: any[]) {
    this.editRows = $event;
  }

  saveMultipleItems() {
    const hasValidData = this.validateUploadData();
    if (hasValidData) {
      const postData = [];
      this.editRows.forEach(rowItem => {
        const fileDate = Extension.ConvertToEstDate(rowItem['fileDate']);
        const dateOfBirth = Extension.ConvertToEstDate(rowItem['dob']);
        const dataItem = {
          name: rowItem['name'],
          csid: 0,
          patientid: 0,
          contact: rowItem['contact'],
          description: rowItem['description'],
          patientCsUniqId: rowItem['patientCsUniqId'],
          fileDate: fileDate,
          dob: dateOfBirth,
          age: rowItem['age'],
          sex: rowItem['sex'],
          address: rowItem['address'],
          district: rowItem['district'],
          state: rowItem['state'],
          height: rowItem['height'],
          weight: rowItem['weight'],
          patientAddictedTo: rowItem['patientAddictedTo'],
          allergicTo: rowItem['allergicTo'],
          service: rowItem['service']
        };
        postData.push(dataItem);
      });
      this.patientCaseSheetService.saveMultipleCaseSheets(postData).subscribe();
    }
  }
  private validateUploadData(): boolean {
    let hasValidData = true;
    if (this.editRows?.length > 0) {
      const hasAllRequiredFields = this.editRows?.find(x => x?.name && x?.sex && x?.fileDate);
      if (!hasAllRequiredFields) {
        hasValidData = false;
        this.snackBarService.errorNotification('Case Sheet', 'Excel has missing required fields (Name/Gender/File Date)');
        return;
      }
      const valueArr = this.editRows?.map(function (item) {
        return item.patientCsUniqId;
      });
      const isDuplicate = valueArr?.some(function (item, idx) {
        return valueArr.indexOf(item) != idx;
      });
      if (isDuplicate) {
        this.snackBarService.errorNotification('Case Sheet', 'Excel has duplicate Patient Id/Op Id');
        hasValidData = false;
      }
      return hasValidData;
    }
  }
  private setExcelColumn() {
    this.config.columns = [
      { data: 'name' },
      { data: 'contact' },
      { data: 'description' },
      { data: 'patientCsUniqId' },
      { data: 'fileDate', type: 'date', dateFormat: 'MM/DD/YYYY' },
      { data: 'dob', type: 'date', dateFormat: 'MM/DD/YYYY' },
      { data: 'age', type: 'numeric' },
      { data: 'sex' },
      { data: 'address' },
      { data: 'district' },
      { data: 'state' },
      {
        data: 'height',
        type: 'numeric',
        numericFormat: {
          pattern: '0.0000'
        },
        width: 40
      },
      {
        data: 'weight',
        type: 'numeric',
        numericFormat: {
          pattern: '0.0000'
        },
        width: 40
      },
      { data: 'patientAddictedTo' },
      { data: 'allergicTo' },
      { data: 'service' }
    ];
    this.config.colHeaders = [
      'Name',
      'Contact',
      'Description',
      'Patient Unique Id',
      'File Date',
      'Date of Birth',
      'Age',
      'Gender',
      'Address',
      'District',
      'State',
      'Height',
      'Weight',
      'Patient Addicted To',
      'Allergic To',
      'Service'
    ];
  }
}
