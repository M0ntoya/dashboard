import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent {
  @Input() avatar = 'https://randomuser.me/api/portraits/men/75.jpg';
  @Input() name = 'Neo Synth';
}
