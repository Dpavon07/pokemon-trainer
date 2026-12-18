import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, switchMap } from 'rxjs';

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private api = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  getFirstGen(): Observable<Pokemon[]> {
    return this.http.get<any>(`${this.api}?limit=151&offset=0`).pipe(
      switchMap((res: any): Observable<any[]> => {
        const peticiones = res.results.map((p: any) =>
          this.http.get<any>(p.url)
        );
        return forkJoin(peticiones) as Observable<any[]>;
      }),
      map((detalles: any[]) =>
        detalles.map((d: any) => ({
          id: d.id,
          name: d.name,
          image: d.sprites.other.home.front_default,
          types: d.types.map((t: any) => t.type.name),
          stats: {
            hp: d.stats[0].base_stat,
            attack: d.stats[1].base_stat,
            defense: d.stats[2].base_stat,
            specialAttack: d.stats[3].base_stat,
            specialDefense: d.stats[4].base_stat,
            speed: d.stats[5].base_stat,
          }
        }))
      )
    );
  }
}