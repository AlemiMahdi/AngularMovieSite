import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  isMenuOpen = false;
  togglaMenyn(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
  stangMeny(): void {
    this.isMenuOpen = false;
  }
}
