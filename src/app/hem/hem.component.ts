import { Component, OnInit } from '@angular/core';
import { HamtadataService } from '../hamtadata.service';

@Component({
  selector: 'app-hem',
  templateUrl: './hem.component.html',
  styleUrls: ['./hem.component.css'],
})
export class HemComponent implements OnInit {
  filmer: any[] = [];
  serier: any[] = [];
  constructor(private hamtaData: HamtadataService) {}

  ngOnInit(): void {
    this.hamtaData.hamtaFilmer().subscribe((data) => {
      this.filmer = data.results.map((film: any) => ({
        ...film,
        posterUrl: this.hamtaData.hamtaPosterUrl(film.poster_path),
        poang: this.hamtaData.hamtaPoang(film),
      }));
    });

    this.hamtaData.hamtaSerier(1).subscribe((data) => {
      this.serier = data.results.map((serie: any) => ({
        ...serie,
        posterUrl: this.hamtaData.hamtaPosterUrl(serie.poster_path),
        poang: this.hamtaData.hamtaPoang(serie),
      }));
    });
  }
}
