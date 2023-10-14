import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PurchaseEditDataService } from '../services/purchase-edit-data.service';

@Component({
  selector: 'hpms-purchase-enrty-main',
  templateUrl: './purchase-enrty-main.component.html',
  styleUrls: ['./purchase-enrty-main.component.scss'],
  providers: [PurchaseEditDataService]
})
export class PurchaseEnrtyMainComponent implements OnInit {
  id: string;
  constructor(private route: ActivatedRoute, private purchaseEditDataService: PurchaseEditDataService) {}
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
  }
  addNewDetails() {}
}
