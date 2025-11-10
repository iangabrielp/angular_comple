import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username:string='';
  password:string='';

  constructor(private authServicio:AuthService, private router:Router){}

    login(){
      this.authServicio.login(this.username,this.password).subscribe((user)=>{
        if(user){
          this.router.navigate(['/perfil']);
        }else{
          alert('Credenciales incorrectas');
        }
    })
  }
}