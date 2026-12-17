import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../../core/service/auth';

@Component({
  imports: [MatToolbarModule, MatButtonModule, RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-shell',
  styleUrl: './shell.scss',
  templateUrl: './shell.html',
})
export class Shell {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);
  hasRoleDriver = computed(() => this.auth.hasRole('DRIVER'));

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
