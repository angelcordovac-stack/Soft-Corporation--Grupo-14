import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  currentScreen = 'registro';
  technicianName = '';
  showModal = false;

  showScreen(id: string) {
    this.currentScreen = id;
    window.scrollTo(0, 0);
  }

  openModal(nombre: string) {
    this.technicianName = nombre;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  confirmarAsignacion() {
    this.closeModal();
    alert('Ticket asignado exitosamente. Se ha notificado al técnico.');
    this.showScreen('registro');
  }
}