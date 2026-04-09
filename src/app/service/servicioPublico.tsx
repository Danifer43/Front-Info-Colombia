import { json } from "stream/consumers";
import { apiBackend } from "../utilities/dominios/apiBackend";
import Scooter from "../models/scooter";



class ServicioPublico{
    public static async peticionGET(urlServicio: string){
        const token = localStorage.getItem('TOKEN_AUTORIZACION');
        const datosEnviar={
            method: "GET",
            headers:{'Content-Type': 'application/json','Authorization': `Bearer ${token}`}

        }

        const url = apiBackend.URL_BASE +urlServicio;
        const resultado = fetch(url, datosEnviar)
        .then((respuesta)=> respuesta.json())
        .then((datos) => {return datos})
        .then((mierror)=> {return mierror})

        return resultado;
    }
    public static async peticionPOST(urlServicio:string, info:any){
        const token = localStorage.getItem('TOKEN_AUTORIZACION');
        const datosEnviar= {
            method: "POST",
            headers:{'Content-Type': 'application/json; charset=UTF-8','Authorization': `Bearer ${token}`},
            body: JSON.stringify({data: info})
        }
        const url = apiBackend.URL_BASE + urlServicio;
        const resultado = fetch (url,datosEnviar)
        .then((respuesta)=> respuesta.json())
        .then((datos)=> {return datos})
        .catch((miError)=> {
            return miError;
        })
        return resultado;
    }
    public static async peticionPUT(urlServicio:string, info: any){
        const token = localStorage.getItem('TOKEN_AUTORIZACION');
        const datosEnviar= {
            method: "PUT",
            headers:{'Content-Type': 'application/json; charset=UTF-8','Authorization': `Bearer ${token}`},
            body:JSON.stringify({data:info})
        }

        const url = apiBackend.URL_BASE + urlServicio;
        const resultado = fetch (url,datosEnviar)
        .then((respuesta)=> respuesta.json())
        .then((datos)=> {return datos})
        .catch((miError)=> {
            return miError;
        })
        return resultado;
    }
    public static async peticionDELETE(urlServicio: string){
        const token = localStorage.getItem('TOKEN_AUTORIZACION');
        const datosEnviar={
            method: "DELETE",
            headers:{'Content-Type': 'application/json; charset=UTF-8','Authorization': `Bearer ${token}`},

        }

        const url = apiBackend.URL_BASE +urlServicio;
        const resultado = fetch(url, datosEnviar)
        .then((respuesta)=> respuesta.json())
        .then((datos) => {return datos})
        .then((mierror)=> {return mierror})

        return resultado;
    }

    /*PARA EL INICIO DE SESSION*/
    public static async peticionPOSTLogin(urlServicio:string, info:any){
        const datosEnviar= {
            method: "POST",
            headers:{"Content-Type":"application/json; chatset=UTF-8"},
            body: JSON.stringify(info)
        }
        const url = apiBackend.URL_BASE + urlServicio;
        const resultado = fetch (url,datosEnviar)
        .then((respuesta)=> respuesta.json())
        .then((datos)=> {return datos})
        .catch((miError)=> {
            return miError;
        })
        return resultado;
    }
    
}
export default ServicioPublico;