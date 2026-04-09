import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons';

export const Organizmo = () => {
    return (
        <div className="p-5 mb-4 bg-success rounded-3">
            <div className="container-fluid py-5">
                <h3 className="display-6 fw-bold text-white">Fundación Universitaria</h3>
                <h3 className="display-6 fw-bold text-white">Juan de Castellanos</h3>
                <p className="col-md-8 fs-5 fw-bold text-warning">
                    Electiva de profundizacion II <br /> Desarrollo Fronted(React T5)
                </p>
                <span style={{ color: "blue" }} className="fs-5 fw-bold">
                    <i className="fa-solid fa laptop-code fa-bounce fs-1"></i>
                    <FontAwesomeIcon icon={faLaptopCode} className="fa-bounce fs-1" />
                    <br />
                    Facultad de Ingenieria y Ciencias Basicas
                    Programa Ingenieria de Sistemas
                </span>
            </div>
        </div>
    );
}

