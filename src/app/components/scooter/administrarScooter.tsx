import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiBackend } from "../../utilities/dominios/apiBackend";
import ServicioPublico from "../../service/servicioPublico";
import { useFormulario } from "../../utilities/misHooks/useFormulario";
import Scooter from "../../models/scooter";
import { Console } from "console";
import { Button, Modal } from "react-bootstrap";




export const AdministrarScooter = () =>{

    const [arregloScooter, setArregloScooter] = useState<Scooter[]>([]);
    const [ScooterSeleccionado, setScooterSeleccionado] = useState<Scooter>(
        new Scooter(0, "", "", "", "", "", ""));
    const parametro = useParams();

    /* Las variables de la ventanita */
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);

    const obtenerDatosScooter = async () => {
        const urlServicio = apiBackend.URL_LISTARSCOOTER;
        const resultado = await ServicioPublico.peticionGET(urlServicio);
        setArregloScooter(Scooter.getData(resultado.data));
        return resultado;
    }

    const eliminarScooter = async (codigo: number) => {
        const respuesta = await ServicioPublico.peticionDELETE(apiBackend.URL_ELIMINARSCOOTER + "/" + codigo);
        if (respuesta.data) {
           console.log("se elimino", respuesta);
        } else {
           
        }
        setShow(false);
        obtenerDatosScooter();
        return respuesta;
    }


    useEffect(() => {
        obtenerDatosScooter();
    }, []);



    return(
        <div className="container">
            <div className="d-flex justify-content-center">
                <div className="col-10 mt-3">
                    <table className="table table-striped table-hover">
                        <thead>
                            <tr className="table-dark">
                                <th style={{ width: "5%" }}>#</th>
                                <th style={{ width: "20%" }}>Nombre</th>
                                <th style={{ width: "20%" }}>Distancia maxima</th>
                                <th style={{ width: "10%" }}>Top Speed</th>
                                <th style={{ width: "10%" }}>Peso</th>
                                <th style={{ width: "10%" }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                arregloScooter.map((objScooter) => (
                                    <tr key={objScooter.id}>
                                        <td>{objScooter.id}</td>
                                        <td>{objScooter.nombre}</td>
                                        <td>{objScooter.distancia_maxima}</td>
                                        <td>{objScooter.velocidad_maxima}</td>
                                        <td>{objScooter.peso}</td>
                        
 
                                        <td className="text-center">
                                            <Link to={`/update/${objScooter.id}`}><i className="fa fa-edit azulito"></i></Link>
                                            &nbsp;&nbsp;
                                            <a href="" onClick={(e)=>{
                                                e.preventDefault();
                                                setShow(true);
                                                setScooterSeleccionado(objScooter);
                                            }}><i className="fa fa-trash rojito fa-6"></i></a>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                    {/* INICIO: ventanita */}
                    <Modal
                        show={show}
                        onHide={handleClose}
                        backdrop="static"
                        keyboard={false}
                    >
                        <Modal.Header closeButton>
                            <Modal.Title>Eliminar Scooter</Modal.Title>
                        </Modal.Header>
                        <Modal.Body className="text-center">
                           ¿ estas seguro de eliminas la Scooter
                           <strong> {ScooterSeleccionado.nombre}</strong>
                           ?
                           <br/>
                        </Modal.Body>
                        <Modal.Footer>
                        <Button variant="danger" onClick={(e)=>{
                                eliminarScooter(ScooterSeleccionado.id);
                                setShow(false);
                            }}>Eliminelo</Button>
                            <Button variant="secundary" onClick={handleClose}>
                                Cancelar
                            </Button>
                            
                        </Modal.Footer>
                    </Modal>
                    {/* FIN: ventanita */}
                </div>
            </div>
        </div>
    )
}