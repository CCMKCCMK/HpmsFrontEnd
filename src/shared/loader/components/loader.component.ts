import { Component, OnInit, OnDestroy } from '@angular/core';
import { LoaderService } from '../services/loader.service';
import { Observable } from 'rxjs';
@Component({
  selector: 'hpms-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit {
  _isVisible = false;

  constructor(private loaderService: LoaderService) {}

  ngOnInit() {
    this.loaderService.displayLoader$.subscribe((value: boolean) => {
      this._isVisible = value;
    });
  }
  get isVisible(): boolean {
    return this._isVisible;
  }
}
