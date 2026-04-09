import { lazy } from "react";
import {Routes , Route} from "react-router-dom";
import { Inicio } from "../contenedor/inicio";
import { Error } from "../contenedor/error";
import { RegionPais } from "../components/regionPais";
import { DepartamentoPais } from "../components/departamentoPais";
import { CiudadDep } from "../components/ciudadDep";
import { PresidentePais } from "../components/presidente";
import { CrearScooter } from "../components/scooter/crearScooter";
import { ListarScooter } from "../components/scooter/listarScooter";
import { AdministrarScooter } from "../components/scooter/administrarScooter";
import { UpdateScooter } from "../components/scooter/actualizarScooter";
import { InicioDeSession } from "../components/public/session";








const LazyInicio=lazy(()=> import('../contenedor/inicio').then(()=>({default:Inicio})));
const LazyError=lazy(()=> import('../contenedor/error').then(()=>({default:Error})));
const LazyRegion=lazy(()=> import('../components/regionPais').then(()=>({default:RegionPais})));
const LazyPresidente=lazy(()=> import('../components/presidente').then(()=>({default:PresidentePais})));
const LazyDepartamento = lazy(()=> import('../components/departamentoPais').then(()=>({default:DepartamentoPais})));
const LazyCiudad = lazy(()=> import('../components/ciudadDep').then(()=>({default:CiudadDep})));

const LazyCrearScooter = lazy(()=> import('../components/scooter/crearScooter').then(()=>({default:CrearScooter})));
const LazyListarScooter = lazy(()=> import('../components/scooter/listarScooter').then(()=>({default:ListarScooter})));
const LazyAdministrarScooter = lazy(()=> import('../components/scooter/administrarScooter').then(()=>({default:AdministrarScooter})));
const LazyActualizarrScooter = lazy(()=> import('../components/scooter/actualizarScooter').then(()=>({default:UpdateScooter})));
const LazyInicioDeSession = lazy(()=> import('../components/public/session').then(()=>({default: InicioDeSession})));





export const Ruteo =()=>{
    return(
        <Routes>
            <Route path="/region" element={<LazyRegion/>}/>
            <Route path="/presidente" element={<LazyPresidente/>}/>
          
            <Route path="/department/:codigo" element={<LazyDepartamento/>}/>
            <Route path="/city/:codigo" element={<LazyCiudad/>}/>

            <Route path="/CrearScooter" element={<LazyCrearScooter/>}/>
            <Route path="/ListarScooter" element={<LazyListarScooter/>}/>
            <Route path="/AdministrarScooter" element={<LazyAdministrarScooter/>}/>
            <Route path="/update/:codigo" element={<LazyActualizarrScooter/>}/>


            <Route path="/login" element={<LazyInicioDeSession/>}/>
   

          
           

            <Route path="/" element={<LazyInicio/>}/>
            <Route path="*" element={<LazyError/>}/>
        </Routes>
    )
}
