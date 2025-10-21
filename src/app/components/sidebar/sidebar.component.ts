import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() username = 'Neo Synth';
  @Input() avatar = 'https://randomuser.me/api/portraits/men/75.jpg';
}
