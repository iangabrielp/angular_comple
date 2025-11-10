import { Component } from '@angular/core';
import { FormularioUsuarioComponent } from "../../components/formulario-usuario/formulario-usuario.component";

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormularioUsuarioComponent],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent {

}
