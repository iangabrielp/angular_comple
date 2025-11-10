import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  constructor(private http:HttpClient) { }

  private API_USUARIOS = 'https://app-deploy-abrsep-2025-default-rtdb.firebaseio.com/'


//GUARDAR
  postUsuarios(usuario:any):Observable<any>{
    return this.http.post(`${this.API_USUARIOS}/usuarios.json`, usuario)
  }

//LEER
  getUsuarios():Observable<any>{
    return this.http.get(`${this.API_USUARIOS}/usuarios.json`)
  }

  //BUSCAR POR ID
  getUsuarioById(id: string):Observable<any>{
    return this.http.get(`${this.API_USUARIOS}/usuarios/${id}.json`)
}

//ELIMINAR
  deleteUsuario(id:string):Observable<any>{
    return this.http.delete(`this.API_USUARIOS/usuarios/${id}.json`)
  }

  //ACTUALIZAR
  putUsuario(id:string, usuario:any):Observable<any>{
    return this.http.put(`${this.API_USUARIOS}/usuarios/${id}.json`, usuario);
  }
}