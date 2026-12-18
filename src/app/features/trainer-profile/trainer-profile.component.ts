import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TrainerService } from '../../services/trainer.service';

@Component({
  selector: 'app-trainer-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './trainer-profile.component.html',
})
export class TrainerProfileComponent {
  photoUrl: string | null = null;
  isMayor = false;
  form: any;
  cargando = false;

  pasatiemposOpciones = ['Jugar Fútbol', 'Ver Series', 'Leer', 'Videojuegos', 'Música', 'Dibujar', 'Cocinar', 'Deportes'];
  pasatiemposSeleccionados: string[] = [];

  constructor(
    private fb: FormBuilder,
    private trainerService: TrainerService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      pasatiempo: ['', Validators.required],
      fechaNacimiento: ['', Validators.required],
      dui: [''],
      carnet: ['']
    });

  
    const guardado = this.trainerService.trainer$.value;
    if (guardado) {
      this.photoUrl = guardado.photoUrl;
      this.form.patchValue(guardado);
      // MANO, CARGAMOS LOS PASATIEMPOS QUE YA HABÍA ELEGIDO, LOCO
      if (guardado.pasatiempo) {
        this.pasatiemposSeleccionados = guardado.pasatiempo.split(', ').filter((x: string) => x);
      }
    }

    this.form.get('fechaNacimiento')?.valueChanges.subscribe((fecha: string) => {
      this.calcularMayor(fecha);
    });

    if (guardado?.fechaNacimiento) {
      this.calcularMayor(guardado.fechaNacimiento);
    }
  }

  calcularMayor(fecha: string) {
    if (!fecha) return;
    const hoy = new Date();
    const nac = new Date(fecha + 'T00:00:00');
    let edad = hoy.getFullYear() - nac.getFullYear();
    if (hoy.getMonth() < nac.getMonth() || (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate())) {
      edad--;
    }
    this.isMayor = edad >= 18;
    const dui = this.form.get('dui');
    const carnet = this.form.get('carnet');
    if (this.isMayor) {
      dui.setValidators([Validators.required, Validators.pattern(/^\d{8}-\d$/)]);
      carnet.clearValidators();
      carnet.setValue('');
    } else {
      carnet.clearValidators();
      dui.clearValidators();
      dui.setValue('');
    }
    dui.updateValueAndValidity();
    carnet.updateValueAndValidity();
  }

  onPhoto(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.photoUrl = reader.result as string;
    reader.readAsDataURL(file);
  }

  formatearDUI(event: any) {
    let valor = event.target.value.replace(/\D/g, '');
    if (valor.length > 9) valor = valor.slice(0, 9);
    if (valor.length > 8) valor = valor.slice(0, 8) + '-' + valor.slice(8);
    this.form.get('dui')?.setValue(valor, { emitEvent: false });
    event.target.value = valor;
  }

  togglePasatiempo(op: string) {
    const i = this.pasatiemposSeleccionados.indexOf(op);
    if (i >= 0) this.pasatiemposSeleccionados.splice(i, 1);
    else this.pasatiemposSeleccionados.push(op);
    this.form.get('pasatiempo')?.setValue(this.pasatiemposSeleccionados.join(', '));
  }

guardar() {
  if (!this.photoUrl) {
    this.form.markAllAsTouched();
    return;
  }
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }
  this.trainerService.guardarTrainer({ ...this.form.value, photoUrl: this.photoUrl });
  this.cargando = true;
  setTimeout(() => {
    this.cargando = false;
    this.router.navigate(['/pokemon-team']);
  }, 1500);
}
}