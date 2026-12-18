import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TrainerService } from '../../services/trainer.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {
  entrenador: any = {};
  equipo: any[] = [];
  edad = 0;

  constructor(
    private trainerService: TrainerService,
    private router: Router
  ) {}

  ngOnInit() {
  
    this.entrenador = this.trainerService.trainer$.value || JSON.parse(localStorage.getItem('trainer') || '{}');
    this.equipo = this.trainerService.equipo$.value || JSON.parse(localStorage.getItem('equipo') || '[]');

    if (this.entrenador?.fechaNacimiento) {
      const hoy = new Date();
      const nac = new Date(this.entrenador.fechaNacimiento + 'T00:00:00');
      this.edad = hoy.getFullYear() - nac.getFullYear();
      if (hoy < new Date(hoy.getFullYear(), nac.getMonth(), nac.getDate())) this.edad--;
    }
  }

  getStat(p: any, i: number) {
    return p.stats?.[i]?.base_stat || [70, 60, 60, 70, 60, 50][i];
  }

  irEditar() { this.router.navigate(['/trainer-profile']); }
  irEditarEquipo() { this.router.navigate(['/pokemon-team']); }

  nuevoEntrenador() {
  if (!confirm('¿Seguro que querés borrar todo y empezar de 0, mano?')) return;
  this.trainerService.limpiarTodo();
  this.router.navigate(['/trainer-profile']);
}


}