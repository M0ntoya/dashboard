import { Component, Input } from '@angular/core';

export interface NavItem { label: string; icon?: string; route?: string; active?: boolean; }

@Component({
  selector: 'app-nav-menu',
  templateUrl: './nav-menu.component.html',
  styleUrls: ['./nav-menu.component.css']
})
export class NavMenuComponent {
  @Input() items: NavItem[] = [
    { label: 'Dashboard', icon: 'fas fa-chart-line', active: true },
    { label: 'Eventos', icon: 'fas fa-compact-disc' },
    { label: 'Tickets', icon: 'fas fa-ticket-alt' },
    { label: 'Artistas', icon: 'fas fa-users' },
    { label: 'Ajustes', icon: 'fas fa-cog' }
  ];
}
