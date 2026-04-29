import { Component, HostListener } from '@angular/core';
import { HamtadataService } from '../hamtadata.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-filmer',
  templateUrl: './filmer.component.html',
  styleUrl: './filmer.component.css',
})
export class FilmerComponent {
  filmer: any[] = [];
  private sida = 1;
  private isLoading = false;

  constructor(private hamtaData: HamtadataService, private router: Router) {}

  ngOnInit(): void {
    this.hamtaFilmer();
  }
  private hamtaFilmer() {
    this.hamtaData.hamtaFilmer(this.sida).subscribe((data) => {
      this.filmer = [
        ...this.filmer,
        ...data.results.map((film: any) => ({
          ...film,
          posterUrl: this.hamtaData.hamtaPosterUrl(film.poster_path),
          poang: this.hamtaData.hamtaPoang(film),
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
        this.hamtaFilmer();
        this.isLoading = false;
      }
    }
  }
  laggTillFavoritFilm(film: any): void {
    this.hamtaData.laggTillFavoritFilm(film);
  }
}
