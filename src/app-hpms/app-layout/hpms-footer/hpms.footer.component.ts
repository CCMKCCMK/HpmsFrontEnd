import { Component, OnInit } from '@angular/core';
import { environment } from '@environments/environment';

@Component({
  selector: 'hpms-footer',
  templateUrl: './hpms.footer.component.html',
  styleUrls: ['./hpms.footer.component.scss']
})
export class HpmsFooterComponent implements OnInit {
  copyRightDate: Date = new Date();
  productName = environment.productName;
  constructor() {}

  ngOnInit() {}
}
