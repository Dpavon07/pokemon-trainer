import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokemonService, Pokemon } from '../../services/pokemon.service';
import { TrainerService } from '../../services/trainer.service';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-pokemon-team',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollingModule],
  templateUrl: './pokemon-team.component.html',
})
export class PokemonTeamComponent implements OnInit {
  todos: Pokemon[] = [];
  filtrados: Pokemon[] = [];
  seleccionados: Pokemon[] = [];
  busqueda = '';
  cargando = true;
  cargandoGuardar = false;


  entrenador: any = {};
  edad = 0;

  constructor(
    private pokeService: PokemonService,
    private trainerService: TrainerService,
    private router: Router
  ) {}

  ngOnInit() {
  
    this.entrenador = this.trainerService.trainer$.value || {};

    
    if (!this.entrenador?.nombre) {
      const g = localStorage.getItem('trainer');
      if (g) this.entrenador = JSON.parse(g);
    }


    if (this.entrenador?.fechaNacimiento) {
      const hoy = new Date();
      const nac = new Date(this.entrenador.fechaNacimiento);
      this.edad = hoy.getFullYear() - nac.getFullYear();
      if (hoy < new Date(hoy.getFullYear(), nac.getMonth(), nac.getDate())) this.edad--;
    }

    this.seleccionados = [...this.trainerService.equipo$.value];

    this.pokeService.getFirstGen().subscribe(pokes => {
      this.todos = pokes;
      this.filtrados = pokes;
      this.cargando = false;
    });
  }

  filtrar() {
    const q = this.busqueda.toLowerCase().trim();
    if (!q) {
      this.filtrados = this.todos;
      return;
    }
    this.filtrados = this.todos.filter(p =>
      p.name.toLowerCase().includes(q) || p.id.toString() === q
    );
  }

  toggle(p: Pokemon) {
    const yaEsta = this.seleccionados.find(x => x.id === p.id);
    if (yaEsta) {
      this.seleccionados = this.seleccionados.filter(x => x.id !== p.id);
      return;
    }
    if (this.seleccionados.length >= 3) {
      alert('¡Solo 3 Pokémon, entrenador! ⚡');
      return;
    }
    this.seleccionados.push(p);
  }

  estaSeleccionado(p: Pokemon) {
    return this.seleccionados.some(x => x.id === p.id);
  }

  guardarEquipo() {
    this.trainerService.guardarEquipo(this.seleccionados);
    
    this.cargandoGuardar = true;
    setTimeout(() => {
      this.cargandoGuardar = false;
      this.router.navigate(['/profile']);
    }, 1500);
  }
}