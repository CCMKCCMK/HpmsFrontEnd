import { Component } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
@Component({
  selector: 'hpms-hpms-reports-designer',
  templateUrl: './hpms-reports-designer.component.html',
  styleUrls: ['./hpms-reports-designer.component.scss']
})
export class HpmsReportsDesignerComponent {
  toolBarItems: RouteData[] = [];
}
