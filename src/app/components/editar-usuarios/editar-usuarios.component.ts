import { Component } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editar-usuarios',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './editar-usuarios.component.html',
  styleUrl: './editar-usuarios.component.css'
})
export class EditarUsuariosComponent {

  id:string = '';
  usuario:any={nombre:'', username:'',email:'', password:''}
  constructor(private servicioUsuario:UsuarioService, private router: Router,private ruta:ActivatedRoute){}

  ngOnInit():void{
    //Recuperar los parametros de la url editar-usuario/1 (id:1)
    this.ruta.params.subscribe(params=>{
      this.id = params['id'];
      this.servicioUsuario.getUsuarioById(this.id).subscribe(u=>{
        this.usuario = u; //es el usuario que se va a mostrar en el formulario
      });
  });

}
editarUsuario(formulario:any):void{
  const usuarioActualizado = {...formulario.value, id:this.id};
  this.servicioUsuario.putUsuario(this.id, usuarioActualizado).subscribe(()=>{
    //actualizar el localstorage con los datos nuevos del usuario
    //para mantener la sesion iniciada
    localStorage.setItem('usuario', JSON.stringify(usuarioActualizado));
    this.router.navigate(['/perfil']);
});
  
  }
}
