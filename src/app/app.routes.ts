import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';
import { LoginComponent } from './components/login/login.component';
import { Pagina404Component } from './pages/pagina404/pagina404.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { authGuard } from './guards/auth.guard';
import { EditarUsuariosComponent } from './components/editar-usuarios/editar-usuarios.component';

export const routes: Routes = [
    {path:'home',component:InicioComponent},
    {path:'',redirectTo:'/home',pathMatch:'full'},
    {path:'registro',component:UsuariosComponent},
    {path:'productos',component:ProductosComponent, canActivate: [authGuard]},
    {path:'login',component:LoginComponent},
    {path:'perfil',component:PerfilComponent},
    {path:'editar-usuario/:id',component:EditarUsuariosComponent},
    
    
    
    {path:'**',component:Pagina404Component}

];
