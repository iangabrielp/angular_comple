import { Component } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-usuario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-usuario.component.html',
  styleUrl: './formulario-usuario.component.css'
})
export class FormularioUsuarioComponent {

  constructor(private usuarioServicio: UsuarioService){}

  nombre: string = '';
  email: string = '';
  username: string = '';
  password: string = '';

  guardarUsuario(formulario:any){
    this.usuarioServicio.postUsuarios(formulario.value).subscribe(()=>{
      window.location.reload();
    })
  }
}
