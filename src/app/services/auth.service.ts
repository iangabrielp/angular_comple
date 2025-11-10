import { Injectable } from '@angular/core';
import { UsuarioService } from './usuario.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private usuarioServicio: UsuarioService) { }

  //funcion que reciba el username y la contraseña
  login(username: string, password: string):Observable<any | null>{
    return this.usuarioServicio.getUsuarios().pipe(
      //transforma los datos respuesta a un arreglo de usuarios para la busqueda mas facil
      map((data:any)=>{
        const usuarios = Object.entries(data).map(([id,value]:any)=>{
          return{id, ...value}
        });
        //Buscar el usuario que tenga esas credenciales ingresadas en el login
        const user = usuarios.find((u:any)=>
          u.username === username && u.password === password);
          //Si coincide el usuario guardamos esos datos en el localStorage poara iniciar sesion
          if (user){
            localStorage.setItem('usuario', JSON.stringify(user));
            return user;
          }else{
            return null;
          }
        })
      );
  }

  //FUNCION PARA CERRAR LA SESION
  logout(){
    localStorage.removeItem('usuario');
  }

  //FUNCION PARA OBTENER LOS DATOS DEL USUSARIO QUE INICIO SESION
  getUsuario():any{
    const u = localStorage.getItem('usuario');
    //SI HAY DATOS,LOS CONVIERTE DE JSON A OBJETO,SI NO EXITEN DATOSD
    //NOS DEVUELVE NULL
    return u ? JSON.parse(u):null;
  }

  // verifica si hay un usuario logueado
  sesionIniciada():boolean{
    //devolver true si existe un ususario y false si no existe
    return !!localStorage.getItem('usuario');
  }
}
