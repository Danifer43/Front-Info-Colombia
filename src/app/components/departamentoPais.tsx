import { useEffect, useState } from "react"
import Departamento from "../models/departamento"
import { Link, useParams } from "react-router-dom"
import { apiColombia } from "../utilities/dominios/apiColombia";
import ServiciosGenericos from "../service/serviciosGenericos";

export const DepartamentoPais = () => {
    const [arregloDepartamentos, setArreloDepartamentos] = useState<Departamento[]>([]);
    const parametro = useParams();

    const obtenerDepartamentos = async () => {
        let url = '';
        let respuesta: any;

        if (Number(parametro.codigo) > 0) {
            url = apiColombia.URL + apiColombia.REGIONES + '/' + parametro.codigo + '/departments';
            respuesta = await ServiciosGenericos.peticionGet(url);
            setArreloDepartamentos(respuesta.departments)
        } else {
            url = apiColombia.URL + apiColombia.DEPARTAMENTOS;
            respuesta = await ServiciosGenericos.peticionGet(url);
            setArreloDepartamentos(respuesta);

        }
        return respuesta;
    }

    useEffect(() => {
        obtenerDepartamentos();

    }, []);

    return (
        <div className="mt-3">
            <div className="d-flex justify-content-center">
                <div className="col-lg-10">
                    <div className="row">
                        {
                            arregloDepartamentos.map((objDepa) => (
                                <div className="col">
                                    <div className="card mb-4 rounded-3 shadow-sm border-primary">
                                        <div className="card-header py-3 text-bg-primary border-primary">
                                            <h4 className="my-0 fw-normal">{objDepa.name}</h4>
                                        </div>
                                        <div className="card-body">
                                            <h4 className="my-0 fw-normal">{objDepa.description}</h4>
                                        </div>
                                        <div className="card-body">
                                            <ul className="list-unstyled mt-3 mb-4">
                                                <li>Area: {objDepa.surface}</li>
                                            </ul>
                                            <div className="card-footer">
                                                <Link to={`/city/${objDepa.id}`}
                                                    className="btn btn-outline-primary col-10"
                                                >Ciudades</Link>
                                            </div>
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