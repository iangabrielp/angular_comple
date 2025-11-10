import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {

  usuario:any;

  constructor(private authServicio: AuthService, private router: Router){
    this.usuario = this.authServicio.getUsuario();
  }

  logout(){
    this.authServicio.logout();
    this.router.navigate(['/login']);
  }

}
