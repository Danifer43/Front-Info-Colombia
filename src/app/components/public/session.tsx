import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { useFormulario } from '../../utilities/misHooks/useFormulario';
import Session from '../../models/session';
import { apiBackend } from '../../utilities/dominios/apiBackend';
import ServicioPublico from '../../service/servicioPublico';
import { ToastContainer } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import { crearMensaje } from '../../utilities/funciones/MensajeToastify';

export const InicioDeSession = () => {
    /* Definición de variables */
    const [inProcess, setInProcess] = useState<boolean>(false);
    type formHtml = React.FormEvent<HTMLFormElement>;


    let { identifier, password, dobleEnlace, objeto } =
        useFormulario<Session>(new Session(0, "", ""));


    const [enProceso, setEnProceso] = useState<boolean>(false);
    const navegacion = useNavigate();

    const InicioSession = async (frm: formHtml) => {
        frm.preventDefault();
        setInProcess(true);
        const formulary = frm.currentTarget;
        formulary.classList.add("was-validated");

        if (formulary.checkValidity() === false) {
            frm.preventDefault();
            frm.stopPropagation();
        } else {
            const url = apiBackend.URL_INISIODESESSION;
            const resultado = await ServicioPublico.peticionPOSTLogin(url, objeto);
            console.log("ESTE ES EL TOKEN", resultado.jwt);

            if (resultado.jwt) {
                const objRecibed: any = jwtDecode(resultado.jwt);
                console.log(objRecibed);
                crearMensaje("Iniciaste Session", "success");
                navegacion("/AdministrarScooter");
                localStorage.setItem("TOKEN_AUTORIZACION", resultado.jwt);
                console.log(localStorage);
            } else {
                crearMensaje("Fallo de inicio de sessio", "error")
                console.log("no se enviaron los datos")
            }
            setEnProceso(false);
        }
    }
    const limpiarCajas = (formulario: HTMLFormElement) => {
        formulario.reset();
        identifier = "";
        password = "";

        formulario.identifier.value = "";
        formulario.password.value = "";

        formulario.classList.remove("was-validated");

    }
    return (
        <div className="d-flex justify-content-center">
            <div className="cod-mb-6">
                <br />
                <ToastContainer />
                <Form validated={enProceso} onSubmit={InicioSession}>
                    <Form.Group className="mb-3" controlId="identifier">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email"
                            required
                            name="identifier"
                            value={identifier}
                            onChange={dobleEnlace} />
                        <Form.Text className="text-muted">
                            Nunca compartiremos su correo electrónico con nadie más.
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="password">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" 
                        required
                        name="password"
                        value={password}
                        onChange={dobleEnlace}/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formBasicCheckbox">
                        <Form.Check type="checkbox" label="Check me out" />
                    </Form.Group>
                    <Button variant="primary" type="submit">
                        Submit
                    </Button>
                </Form>
            </div>
        </div>
    );
}

