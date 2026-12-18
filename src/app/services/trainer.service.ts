import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Trainer {
  nombre: string;
  pasatiempo: string;
  fechaNacimiento: string;
  dui: string;
  carnet: string;
  photoUrl: string | null;
}

@Injectable({ providedIn: 'root' })
export class TrainerService {

  trainer$ = new BehaviorSubject<Trainer | null>(JSON.parse(localStorage.getItem('trainer') || 'null'));
  equipo$ = new BehaviorSubject<any[]>(JSON.parse(localStorage.getItem('equipo') || '[]'));

  guardarTrainer(t: Trainer) {
    localStorage.setItem('trainer', JSON.stringify(t));
    this.trainer$.next(t);
  }

  guardarEquipo(equipo: any[]) {
    localStorage.setItem('equipo', JSON.stringify(equipo));
    this.equipo$.next(equipo);
  }

  limpiarTodo() {
  localStorage.removeItem('trainer');
  localStorage.removeItem('equipo');
  this.trainer$.next(null);
  this.equipo$.next([]);
}
}