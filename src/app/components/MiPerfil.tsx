import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons';
import fotico from '../../assets/Images/logo.png'

export const MiPerfil = () => {
    return (
        <div className="p-5 mb-0 bg-secondary rounded-3">
            <div className="container-fluid py-5">
                <div className="row">
                    <div className="col-md-8">
                        <h3 className="display-6 fw-bold text-white">Nombres Apellidos</h3>
                        <h3 className="display-6 fw-bold text-white">Perfil Profesional</h3>
                        <p className="fs-5 fw-bold text-warning">
                            Donde Vive <br /> Tiempo de experiencia <br /> trabajando con tecnologia
                        </p>
                        <span style={{ color: "blue" }} className="fs-5 fw-bold">
                            <FontAwesomeIcon icon={faLaptopCode} className="fa-bounce fs-1" />
                            <br />
                            Lenguajes o tecnologias
                            <br />
                            <br />
                        </span>
                    </div>
                    <div className="col-md-3">
                        <img src={fotico} alt="Foto de perfil" style={{ height: "150px" }} />
                    </div>
                </div>
            </div>
        </div>
    );
};