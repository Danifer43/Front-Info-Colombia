import { useEffect, useState } from "react"
import Ciudad from "../models/ciudad"
import { Link, useParams } from "react-router-dom"
import { apiColombia } from "../utilities/dominios/apiColombia";
import ServiciosGenericos from "../service/serviciosGenericos";

export const CiudadDep = () => {
    const [arregloCiudades, setArregloCiudades] = useState <Ciudad[]>([]);
    const parametro = useParams();

    const obtenerCiudades = async () => {
        let url = '';
        let respuesta: any;

        if (Number(parametro.codigo) > 0) {
            url = apiColombia.URL + apiColombia.DEPARTAMENTOS + '/' + parametro.codigo + '/cities';
            respuesta = await ServiciosGenericos.peticionGet(url);
            setArregloCiudades(respuesta)
        } else {
            url = apiColombia.URL + apiColombia.CIUDADES;
            respuesta = await ServiciosGenericos.peticionGet(url);
            setArregloCiudades(respuesta);

        }
        return respuesta;
    }

    useEffect(() => {
        obtenerCiudades();

    }, []);

    return (
        
<div className="mt-3">
            <div className="d-flex justify-content-center">
                <div className="col-lg-10">
                    <div className="row">
                        {
                            arregloCiudades.map((objCity) => (
                                <div className="col-3">
                                    <div className="card mb-4 rounded-3  shadow-sm border-primary">
                                        <div className="card-header py-3 text-bg-primary border-primary">
                                            <h4 className="my-0 fw-normal">{objCity.name}</h4>
                                        </div>
                                        <div className="card-body">
                                            <h4 className="my-0 fw-normal">{objCity.description}</h4>
                                        </div>
                                        <div className="card-body">
                                            <h4 className="my-0 fw-normal">{objCity.population}</h4>
                                        </div>
                                        <div className="card-body">
                                            <ul className="list-unstyled mt-3 mb-4">
                                                <li>Area: {objCity.surface}</li>
                                            </ul>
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