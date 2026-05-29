import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MatButtonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  /** Controla a exibição do mega-menu "Soluções". */
  menuOpen = signal(false);
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  openMenu(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.menuOpen.set(true);
  }

  /** Pequeno atraso ao sair para o usuário conseguir mover o mouse até o painel. */
  scheduleClose(): void {
    this.closeTimer = setTimeout(() => this.menuOpen.set(false), 150);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
