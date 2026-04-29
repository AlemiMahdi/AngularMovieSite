import { Component } from '@angular/core';
import { HamtadataService } from '../hamtadata.service';

@Component({
  selector: 'app-favoriter',
  templateUrl: './favoriter.component.html',
  styleUrl: './favoriter.component.css',
})
export class FavoriterComponent {
  favoritFilmer: any[] = [];
  favoritSerier: any[] = [];
  constructor(private hamtaData: HamtadataService) {}

  ngOnInit(): void {
    this.hamtaData.favoritFilmer$.subscribe((favoritFilmer) => {
      this.favoritFilmer = favoritFilmer;
    });
    this.hamtaData.favoritSerier$.subscribe((favoritSerier) => {
      this.favoritSerier = favoritSerier;
    });
  }
  taBortFavoritFilm(film: any): void {
    this.hamtaData.taBortFavoritFilm(film);
  }
  taBortFavoritSerie(serie: any): void {
    this.hamtaData.taBortFavoritSerie(serie);
  }
}
