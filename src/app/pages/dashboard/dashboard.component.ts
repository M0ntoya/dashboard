import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardPageComponent {
  stats = [
    { title: 'Ventas Hoy', value: '1.2K', subtitle: 'Tickets Vendidos', color: 'var(--azul-electrico)' },
    { title: 'Próximo Evento', value: 'Retrowave', subtitle: '12 Días Restantes', color: 'var(--naranja-atardecer)' },
    { title: 'Ganancia Neta', value: '$45K', subtitle: 'Total Acumulado', color: 'var(--magenta-retro)' },
    { title: 'Visitantes Web', value: '8.5K', subtitle: 'Últimas 24h', color: 'var(--azul-electrico)' }
  ];

  activities = [
    'Nuevo ticket de <strong>VIP</strong> vendido.',
    'Comentario de fan en Facebook.',
    'Artistas confirmados: <strong>Kyoto Beats</strong>.'
  ];
}
