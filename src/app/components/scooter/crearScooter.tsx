import React, { useState } from 'react';
import Scooter from '../../models/scooter';
import { useFormulario } from '../../utilities/misHooks/useFormulario';
import { useNavigate } from 'react-router-dom';
import { Button, Form, ToastContainer } from "react-bootstrap";


import ServicioPublico from '../../service/servicioPublico';
import { apiBackend } from '../../utilities/dominios/apiBackend';





export const CrearScooter = () => {

  type formHtml = React.FormEvent<HTMLFormElement>;

  let { nombre, distancia_maxima, velocidad_maxima, potencia_maxima, peso, descripcion, dobleEnlace, objeto } =
    useFormulario<Scooter>(new Scooter(0, "", "", "", "", "", ""));

  const [enProceso, setEnProceso] = useState<boolean>(false);
  const navegacion = useNavigate();

  const enviarFormulario = async (formulario: formHtml) => {
    formulario.preventDefault();
    setEnProceso(true);
    const frm = formulario.currentTarget;
    frm.classList.add("was-validated");

    if (frm.checkValidity() == false) {
      formulario.preventDefault();
      formulario.stopPropagation();

    } else {
      const url = apiBackend.URL_CREARSCOOTER;
      const resultado = await ServicioPublico.peticionPOST(url, objeto);


      if (resultado) {
        console.log("Estos son los datos", resultado);
        navegacion("/ListarScooter");
      } else {
        console.log("no se enviaron los datos")
      }
      setEnProceso(false);
    }
  }
  const limpiarCajas = (formulario: HTMLFormElement) => {
    formulario.reset();
    nombre = "";
    distancia_maxima = "";
    velocidad_maxima = "";
    potencia_maxima = "";
    peso = "";
    descripcion = "";

    formulario.nombre.value = "";
    formulario.distancia_maxima.value = "";
    formulario.potencia_maxima.value = "";
    formulario.peso.value = "";
    formulario.descripcion.value = "";
    formulario.classList.remove("was-validated");

  }


  return (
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
                  Registrar Scooter
                </Button>
              </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
