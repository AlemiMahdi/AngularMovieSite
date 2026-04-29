import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-till-toppen-knapp',
  templateUrl: './till-toppen-knapp.component.html',
  styleUrl: './till-toppen-knapp.component.css',
})
export class TillToppenKnappComponent {
  public knappSyns = false;

  @HostListener('window:scroll', ['$event'])
  paSkroll(): void {
    this.knappSyns = window.scrollY > 100;
  }
  skrollTillTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
