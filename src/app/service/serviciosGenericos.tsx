class ServiciosGenericos{
    public static async peticionGet(url:string): Promise<any>{
        const datosEnviar = {
            method:"GET",
            headers:{"Content-Type": "application/json; charset-UTF8"}
        }

        const respuesta =  fetch(url, datosEnviar)
        .then((res)=>res.json())
        .then((datos)=>{return datos})
        .catch((miError)=> {return miError});

        return respuesta;
    }
}
export default ServiciosGenericos;