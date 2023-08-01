import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { MenuService } from 'app-hpms/services/menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { DOCUMENT } from '@angular/common';
@Component({
  selector: 'hpms-hpms-reports-designer',
  templateUrl: './hpms-reports-designer.component.html',
  styleUrls: ['./hpms-reports-designer.component.scss']
})
export class HpmsReportsDesignerComponent implements OnInit, OnDestroy {
  toolBarItems: RouteData[] = [];
  cssId = 'reportDesignetBootstrap';
  constructor(public menuService: MenuService, @Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    this.loadIfNot('../../../assets/css/bootstrap.css');
  }
  loadIfNot(url) {
    const element = document.getElementById(this.cssId);
    if (!element) {
      var head = document.getElementsByTagName('head')[0];
      var link = document.createElement('link');
      link.id = this.cssId;
      link.rel = 'stylesheet';
      link.type = 'text/css';
      link.href = url;
      link.media = 'all';
      head.appendChild(link);
    } else {
      if (element) {
        element.removeAttribute('disabled');
      }
    }
  }
  disable() {
    const element = document.getElementById(this.cssId); //.disabled = true;
    if (element) {
      element.setAttribute('disabled', 'true');
    }
  }
  ngOnDestroy() {
    this.disable();
  }
}
