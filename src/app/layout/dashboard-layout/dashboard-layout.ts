import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarUser } from '../../partials/navbar-user/navbar-user';
import { SidebarComponent } from '../../partials/sidebar/sidebar';// O SidebarComponent según el nombre de tu clase

@Component({
  selector: 'app-dashboard-layout',
  imports: [
    RouterOutlet,
    NavbarUser,
    SidebarComponent// O SidebarComponent
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss'
})
export class DashboardLayout {}
