import { Component, HostListener } from '@angular/core';
import { HamtadataService } from '../hamtadata.service';

@Component({
  selector: 'app-serier',
  templateUrl: './serier.component.html',
  styleUrls: ['./serier.component.css'],
})
export class SerierComponent {
  serier: any[] = [];
  private sida = 1;
  private isLoading = false;

  constructor(private hamtaData: HamtadataService) {}

  ngOnInit(): void {
    this.hamtaSerier();
  }
  private hamtaSerier(): void {
    this.hamtaData.hamtaSerier(this.sida).subscribe((data) => {
      this.serier = [
        ...this.serier,
        ...data.results.map((serie: any) => ({
          ...serie,
          posterUrl: this.hamtaData.hamtaPosterUrl(serie.poster_path),
          poang: this.hamtaData.hamtaPoang(serie),
        })),
      ];
    });
  }
  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    if (!this.isLoading) {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const clientHeight = document.documentElement.clientHeight;
      const scrollBottom = scrollHeight - (scrollTop + clientHeight);

      if (scrollBottom < 100) {
        this.isLoading = true;
        this.sida++;
        this.hamtaSerier();
        this.isLoading = false;
      }
    }
  }

  laggTillFavoritSerie(serie: any): void {
    this.hamtaData.laggTillFavoritSerier(serie);
  }
}
