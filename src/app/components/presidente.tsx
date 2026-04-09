import { useEffect, useState } from "react"
import Presidente  from "../models/Presidente"
import { apiColombia } from "../utilities/dominios/apiColombia";
import ServiciosGenericos from "../service/serviciosGenericos";
import { Link } from "react-router-dom";

export const PresidentePais = () => {
    const [arregloPresidentes, serArregloPresidentes] = useState<Presidente[]>([]);

    const obtenerDatosPresidente = async () => {
        const urlServicio = apiColombia.URL + apiColombia.PRESIDENTES;
        const resultado = await ServiciosGenericos.peticionGet(urlServicio);
        serArregloPresidentes(resultado);
        return resultado;
    }
    useEffect(() => {
        obtenerDatosPresidente();
    }, []);
    
    return (
        <div className="mt-3">
            <div className="d-flex justify-content-center">
                <div className="col-lg-10">
                    <div className="row">

                        {
                            arregloPresidentes.map((objPresidente) => (
                                <div className="col-md-4 mb-3">
                                    <div className=" card  rounded-3 shadow-sm">
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Nombre &nbsp;
                                                <span className="fw-light">{objPresidente.name}</span>
                                            </h5>
                                        </div>
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Apellido &nbsp;
                                                <span className="fw-light">{objPresidente.lastName}</span>
                                            </h5>
                                        </div>
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Descripcion &nbsp;
                                                <span className="fw-light">{objPresidente.description}</span>
                                            </h5>
                                        </div>
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Inicio &nbsp;
                                                <span className="fw-light">{objPresidente.startPeriodDate}</span>
                                            </h5>
                                        </div>
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Fin &nbsp;
                                                <span className="fw-light">{objPresidente.endPeriodDate}</span>
                                            </h5>
                                        </div>
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Partido politico &nbsp;
                                                <span className="fw-light">{objPresidente.politicalParty}</span>
                                            </h5>
                                        </div>
                                        <div className="card-header bg-black text-white">
                                            <img src={objPresidente.image} style={{height:"400px"}}/>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    
    )
}