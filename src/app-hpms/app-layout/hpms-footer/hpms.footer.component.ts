import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-footer',
  templateUrl: './hpms.footer.component.html',
  styleUrls: ['./hpms.footer.component.css']
})
export class HpmsFooterComponent implements OnInit {
  Hpms : Date = new Date();
  
  constructor() { }

  ngOnInit() {
  }

}
