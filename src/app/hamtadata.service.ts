import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HamtadataService {
  private apiNyckel = 'd6893edd5df185bad44794207c0e8d46';
  private apiUrl = 'https://api.themoviedb.org/3';
  private imageBaseUrl = 'https://image.tmdb.org/t/p';

  private favoritFilmerSubject = new BehaviorSubject<any[]>([]);
  favoritFilmer$ = this.favoritFilmerSubject.asObservable();
  private favoritSerierSubject = new BehaviorSubject<any[]>([]);
  favoritSerier$ = this.favoritSerierSubject.asObservable();

  constructor(private http: HttpClient) {}

  hamtaFilmer(sida: number = 1): Observable<any> {
    const url = `${this.apiUrl}/movie/popular?api_key=${this.apiNyckel}&page=${sida}`;
    return this.http.get(url);
  }
  hamtaSerier(sida: number = 1): Observable<any> {
    const url = `${this.apiUrl}/tv/popular?api_key=${this.apiNyckel}&page=${sida}`;
    return this.http.get(url);
  }
  hamtaPosterUrl(posterPath: string, storlek: string = 'w500'): string {
    return `${this.imageBaseUrl}/${storlek}/${posterPath}`;
  }
  hamtaPoang(item: any): string {
    return item.vote_average.toFixed(1);
  }
  hamtaFavoritFilmer(): any[] {
    return this.favoritFilmerSubject.value;
  }
  hamtaFavoritSerier(): any[] {
    return this.favoritSerierSubject.value;
  }
  laggTillFavoritFilm(film: any): void {
    const favoritFilmer = this.hamtaFavoritFilmer();
    if (!favoritFilmer.some((f) => f.id === film.id)) {
      this.favoritFilmerSubject.next([...favoritFilmer, film]);
    }
  }
  laggTillFavoritSerier(serie: any): void {
    const favoritSerier = this.hamtaFavoritSerier();
    if (!favoritSerier.some((s) => s.id === serie.id)) {
      this.favoritSerierSubject.next([...favoritSerier, serie]);
    }
  }
  taBortFavoritFilm(film: any): void {
    const favoritFilmer = this.hamtaFavoritFilmer();
    const uppdateradeFavoriter = favoritFilmer.filter((f) => f.id !== film.id);
    this.favoritFilmerSubject.next(uppdateradeFavoriter);
  }
  taBortFavoritSerie(serie: any): void {
    const favoritSerier = this.hamtaFavoritSerier();
    const uppdateradeSerier = favoritSerier.filter((s) => s.id !== serie.id);
    this.favoritSerierSubject.next(uppdateradeSerier);
  }
}
