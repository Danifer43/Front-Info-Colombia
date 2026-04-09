import { useEffect, useState } from "react"
import Pais from "../models/pais"
import { apiColombia } from "../utilities/dominios/apiColombia";
import ServiciosGenericos from "../service/serviciosGenericos";
import { Link } from "react-router-dom";

    export const Inicio = () =>{

       const [objPais, setObjPais] = useState<Pais>(new Pais(0,"","","","","",[],"","",[]));
       
       const obtenerDatosPais = async () =>{
        const urlServicio= apiColombia.URL+apiColombia.DETALLE_PAIS;
        const resultado =await ServiciosGenericos.peticionGet(urlServicio);
        setObjPais(resultado);
        console.log(objPais);
        return resultado;
        }

   useEffect(()=>{
    obtenerDatosPais();
   },[])     
    
   return(
        <div className="mt-3">
            <div className="d-flex justify-content-center">
                <div className="col-md-10">
                    <div className="p-4 p-md-5 text-black rounded-3 bg-info">
                      <div className="col-11 px-0">
                        <h1 className="display-4 fst-italic">{objPais.name}</h1>
                        <p className="my-3 fst-italic fw-light">{objPais.description}</p>
                        <div className="row">
                            <div className="col-sm-4">
                                <p className="mb-0 fw-semibold">Ciudad Capital: {objPais.stateCapital}</p>
                                <p className="mb-0 fw-semibold">Moneda: {objPais.currency}</p>
                                <p className="mb-0 fw-semibold">Zona Horaria: {objPais.timeZone}</p>
                                <p className="mb-0 fw-semibold">Poblacion: {objPais.population}</p>
                                <p className="mb-0 fw-semibold">Superficie: {objPais.surface} m2</p>
                            </div>
                            <div className="col-sm-8">
                               <p> Lenguajes :
                                    {objPais.languages.map((lenguaje) => 
                                        <span> {lenguaje}&nbsp;</span>
                                    )}
                               </p>
                               <div className="row">     
                                    {
                                        objPais.flags.map((banderita) =>(
                                            <div className="col-sm-3">
                                                <div className="card shadow-sm">
                                                <img src={banderita} alt="fotoBandera"
                                                className="card-img-top" style={{height:"150px"}}></img>
                                            </div>
                                            </div>
                                        ))
                                    }

                                </div>
                            </div>
                        </div>
                      </div>  

                    <div className="m-3">
                        <Link className="btn btn-outline-danger  col-md-3" to="/region">Regiones</Link>            
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}