import { Component, OnInit } from '@angular/core';
import { LanguageService } from '@shared/services/language.service';

@Component({
  selector: 'hpms-language-options',
  templateUrl: './language-options.component.html',
  styleUrls: ['./language-options.component.scss']
})
export class LanguageOptionsComponent implements OnInit {
  activeLanaguage = 'en';
  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {}
  changeLanguage($event) {
    this.languageService.changeLanguage(this.activeLanaguage);
  }
}
