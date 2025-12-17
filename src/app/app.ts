import { PlatformService } from './core/services/platform/platform.service';

import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from './core/flowbite/flowbite';
import { NavbarComponent } from "./layout/navbar/navbar.component";
import { FooterComponent } from "./layout/footer/footer.component";
import { NgxSpinnerModule } from "ngx-spinner";
import { NgxSpinnerService } from "ngx-spinner";
import {TranslatePipe, TranslateDirective, TranslateService} from '@ngx-translate/core';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent , NgxSpinnerModule,TranslatePipe,
    TranslateDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly transTitle = signal('ngx-translate-demo-standalone');
  ngxSpinnerService : NgxSpinnerService = inject(NgxSpinnerService);
  protected readonly title = signal('e-commerce');
  constructor(private flowbiteService: FlowbiteService) {}
  private translate = inject(TranslateService);
  private platformService : PlatformService = inject(PlatformService);


  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

    if (this.platformService.isBrowser()) {
      const savedLanguage = localStorage.getItem('language') || 'en';
      this.useLanguage(savedLanguage);
    }
  }
  useLanguage(language: string): void {
      this.translate.use(language);
  }
}
