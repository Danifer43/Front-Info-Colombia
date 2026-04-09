import { useEffect, useState } from "react";
import Scooter from "../../models/scooter";
import ServicioPublico from "../../service/servicioPublico";
import { apiBackend } from "../../utilities/dominios/apiBackend";
import { Button } from "react-bootstrap";


export const ListarScooter = () => {
    const [arregloScooter, setArregloScooter] = useState<Scooter[]>([]);

    const obtenerDatosScooter = async () => {
        const urlServicio = apiBackend.URL_LISTARSCOOTER;
        const resultado = await ServicioPublico.peticionGET(urlServicio);
        setArregloScooter(Scooter.getData(resultado.data));
        return resultado;
    }
    useEffect(() => {
        obtenerDatosScooter();
    }, []);

    return (
        <div className="mt-3">
            <div className="d-flex justify-content-center">
                <div className="col-lg-10">
                    <div className="row">
                        {arregloScooter.map((objScooter,indice) => (
                            <div key={objScooter.id} className="col-md-4 mb-3">
                                <div className=" card  rounded-3 shadow-sm">
                                    <div className="card-header text-bg-secondary p-3">
                                        <h5 className="fst-italic">ID &nbsp;
                                            <span className="fw-light">{objScooter.id}</span>
                                        </h5>
                                        <h5 className="fst-italic">Nombre &nbsp;
                                            <span className="fw-light">{objScooter.nombre}</span>
                                        </h5>
                                    </div>
                                    <div className="card-header">
                                        <h5 className="fst-italic">Descripcion: &nbsp;
                                            <span className="fw-light">{objScooter.descripcion}</span>
                                        </h5>
                                    </div>
                                    <div className="card-header ">
                                        <h5 className="fst-italic">Distancia Maxima &nbsp;
                                            <span className="fw-light">{objScooter.distancia_maxima}</span>
                                        </h5>
                                    </div>
                                    <div className="card-header">
                                        <h5 className="fst-italic">Velocidad Maxima &nbsp;
                                            <span className="fw-light">{objScooter.velocidad_maxima}</span>
                                        </h5>
                                    </div>
                                    <div className="card-header">
                                        <h5 className="fst-italic">Potencia Maxima &nbsp;
                                            <span className="fw-light">{objScooter.potencia_maxima}</span>
                                        </h5>
                                    </div>
                                    <div className="card-header">
                                        <h5 className="fst-italic">Peso &nbsp;
                                            <span className="fw-light">{objScooter.peso}</span>
                                        </h5>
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