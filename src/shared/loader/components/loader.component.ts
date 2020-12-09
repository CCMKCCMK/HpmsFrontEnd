import { Component, OnInit, OnDestroy } from '@angular/core';
import { LoaderService } from '../services/loader.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'hpms-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit, OnDestroy {
  loaderSubscription: Subscription;
  isVisible = false;

  constructor(private loaderService: LoaderService) { }

  ngOnInit() {
    this.loaderSubscription = this.loaderService.loaderState$.subscribe(
      (value: boolean) => {
        setTimeout(() => {
          this.isVisible = value;
        }, 300);
      }
    );
  }

  ngOnDestroy() {
    if (this.loaderSubscription) {
      this.loaderSubscription.unsubscribe();
    }
  }
}
