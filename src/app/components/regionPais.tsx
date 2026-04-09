import { useEffect, useState } from "react"
import Region from "../models/region"
import { apiColombia } from "../utilities/dominios/apiColombia";
import ServiciosGenericos from "../service/serviciosGenericos";
import { Link } from "react-router-dom";

export const RegionPais = () => {

    const [arregloRegiones, serArregloRegiones] = useState<Region[]>([]);

    const obtenerDatosRegiones = async () => {
        const urlServicio = apiColombia.URL + apiColombia.REGIONES;
        const resultado = await ServiciosGenericos.peticionGet(urlServicio);
        serArregloRegiones(resultado);
        return resultado;
    }
    useEffect(() => {
        obtenerDatosRegiones();
    }, []);


    return (
        <div className="mt-3">
            <div className="d-flex justify-content-center">
                <div className="col-lg-10">
                    <div className="row">

                        {
                            arregloRegiones.map((objRegion) => (
                                <div className="col-md-4 mb-3">
                                    <div className=" card  rounded-3 shadow-sm">
                                        <div className="card-header bg-black text-white">
                                            <h5 className="fst-italic">Region &nbsp;
                                                <span className="fw-light">{objRegion.name}</span>
                                            </h5>
                                        </div>
                                        <div className="card-body">
                                            <span className="fw-semibold fst-italic fs-5">
                                                {objRegion.description}
                                            </span>
                                        </div>
                                        <div className="card-footer">
                                            <Link to={`/department/${objRegion.id}`}
                                                className="btn btn-outline-primary col-10"
                                            >Departamento</Link>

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