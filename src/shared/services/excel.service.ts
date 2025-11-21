import { Injectable } from '@angular/core';
import { Workbook } from 'exceljs';
import * as fs from 'file-saver';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { DateFieldHelperService } from './date-field-helper.service';
@Injectable({
  providedIn: 'root'
})
export class ExcelService {
  constructor(private dateFieldHelperService: DateFieldHelperService) {}

  generateExcel(excelConfig: ExcelConfig) {
    // Create workbook and worksheet
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet(excelConfig.sheetName);
    // Add Row and formatting
    excelConfig.title?.forEach(rowItem => {
      if (rowItem) {
        const titleRow = worksheet.addRow([rowItem]);
        titleRow.font = { name: 'Comic Sans MS', family: 4, size: 16, underline: 'double', bold: true };
      }
    });
    worksheet.addRow([]);
    const subTitleRow = worksheet.addRow(['Date : ' + this.dateFieldHelperService.formatDateValue(new Date())]);
    // Add Header Row
    const headerRow = worksheet.addRow(excelConfig.header);

    // Cell Style : Fill and Border
    headerRow.eachCell(cell => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFFFF00' },
        bgColor: { argb: 'FF0000FF' }
      };
      cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
    });
    // Add Data and Conditional Formatting
    excelConfig.data.forEach(d => {
      worksheet.addRow(d);
      // const qty = row.getCell(5);
      // let color = 'FF99FF99';
      // if (+qty.value < 500) {
      //   color = 'FF9999';
      // }

      // qty.fill = {
      //   type: 'pattern',
      //   pattern: 'solid',
      //   fgColor: { argb: color }
      // };
    });

    // worksheet.getColumn(3).width = 30;
    // worksheet.getColumn(4).width = 30;
    worksheet.addRow([]);

    // Footer Row
    const footerRow = worksheet.addRow(['This is system generated excel sheet.']);
    footerRow.getCell(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFCCFFE5' }
    };
    footerRow.getCell(1).border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };

    // Merge Cells
    worksheet.mergeCells(`A${footerRow.number}:F${footerRow.number}`);

    // Generate Excel File with given name
    workbook.xlsx.writeBuffer().then((data: any) => {
      const blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      fs.saveAs(blob, excelConfig.fileNameWithoutExtension + '.xlsx');
    });
  }
}
