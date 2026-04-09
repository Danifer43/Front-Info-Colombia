import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiBackend } from "../../utilities/dominios/apiBackend";
import ServicioPublico from "../../service/servicioPublico";
import { useFormulario } from "../../utilities/misHooks/useFormulario";
import Scooter from "../../models/scooter";
import { ToastContainer } from "react-toastify";
import { Button, Form } from "react-bootstrap";

export const UpdateScooter = () =>{
    const [enProceso, setEnProceso] = useState<boolean>(false);

    type formHtml = React.FormEvent<HTMLFormElement>;
    const parametro = useParams();

    const [termino, setTermino] = useState<boolean>(false);
    const navegacion = useNavigate();

    const obtenerScooter = async () => {
        let url = " ";
        let respuesta: any;

        url = apiBackend.URL_ACTUALIZARSCOOTER + "/" + parametro.codigo;
        respuesta = await ServicioPublico.peticionGET(url);
        objeto.id = Number(parametro.codigo);
        objeto.nombre = respuesta.data.attributes.nombre;
        objeto.distancia_maxima = respuesta.data.attributes.distancia_maxima;
        objeto.velocidad_maxima = respuesta.data.attributes.velocidad_maxima;
        objeto.potencia_maxima = respuesta.data.attributes.potencia_maxima;
        objeto.peso = respuesta.data.attributes.peso;
        objeto.descripcion = respuesta.data.attributes.descripcion;

        if (respuesta.data) {
            setTermino(true);
        }
        return respuesta;
    }

    useEffect(() => {
        obtenerScooter();

    }, []);

    let { nombre, distancia_maxima, velocidad_maxima, potencia_maxima, peso, descripcion, dobleEnlace, objeto } =
    useFormulario<Scooter>(new Scooter(0, "", "", "", "", "", ""));



    const enviarFormulario = async (formulario: formHtml) => {
        formulario.preventDefault();
        setEnProceso(true);
        const frm = formulario.currentTarget;
        frm.classList.add("was-validated");

        if (frm.checkValidity() == false) {
            formulario.preventDefault();
            formulario.stopPropagation();

        } else {

            const resultado = await ServicioPublico.peticionPUT(apiBackend.URL_ACTUALIZARSCOOTER+"/"+objeto.id, objeto);

           
            if (resultado) {
                console.log("Estos son los datos", resultado);
                navegacion("/AdministrarScooter");
            } else {

            }
            setEnProceso(false);
        }
    }

    return(
        <div className="d-flex justify-content-center">
        <div className="cod-mb-6">
          <br />
          <ToastContainer />
          <Form validated={enProceso} onSubmit={enviarFormulario}>
            <div className="card" style={{ width: '25rem', height: 'auto' }}>
              <div className="card-header">
                <h3>Formulario Scooter</h3>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <Form.Group controlId="nombre">
                    <Form.Label><span className="rojito">*</span>Nombre </Form.Label>
                    <Form.Control type="text"
                      required
                      name="nombre"
                      value={nombre}
                      onChange={dobleEnlace} />
                  </Form.Group>
                </div>
                <div className="mb-3">
                  <Form.Group controlId="distancia_maxima">
                    <Form.Label><span className="rojito">*</span> Distancia maxima</Form.Label>
                    <Form.Control type="text"
                      required
                      name="distancia_maxima"
                      value={distancia_maxima}
                      onChange={dobleEnlace} />
                  </Form.Group>
                </div>
                <div className="mb-3">
                  <Form.Group controlId="velocidad_maxima">
                    <Form.Label><span className="rojito">*</span> Velocidad maxima</Form.Label>
                    <Form.Control type="text"
                      required
                      name="velocidad_maxima"
                      value={velocidad_maxima}
                      onChange={dobleEnlace} />
                  </Form.Group>
                </div>
                <div className="mb-3">
                  <Form.Group controlId="potencia_maxima">
                    <Form.Label><span className="rojito">*</span> Potencia maxima</Form.Label>
                    <Form.Control type="text"
                      required
                      name="potencia_maxima"
                      value={potencia_maxima}
                      onChange={dobleEnlace} />
                  </Form.Group>
                </div>
                <div className="mb-3">
                  <Form.Group controlId="peso">
                    <Form.Label><span className="rojito">*</span> Peso</Form.Label>
                    <Form.Control type="text"
                      required
                      name="peso"
                      value={peso}
                      onChange={dobleEnlace} />
                  </Form.Group>
                </div>
                <div className="mb-3">
                  <Form.Group controlId="descripcion">
                    <Form.Label><span className="rojito">*</span> Descripcion</Form.Label>
                    <Form.Control type="text"
                      required
                      name="descripcion"
                      value={descripcion}
                      onChange={dobleEnlace} />
                  </Form.Group>
                </div>
              </div>
              
                <div className="card">
                  <Button variant="primary" type="submit">
                    Actualizar Scooter
                  </Button>
                </div>
            </div>
          </Form>
        </div>
      </div>
    )
}