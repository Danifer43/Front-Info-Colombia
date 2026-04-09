import { Organizmo } from './Organizmo';
import { MiPerfil } from './MiPerfil';


export const Contenido = () => {
    return (
        <div className="container">
            <div className="d-flex justify-content-center">

                <div className="col-md-6 bg-success m-2 rounded-2">
                    <Organizmo />
                </div>
                <div className="col-md-6 bg-danger m-2 rounded-2">
                    <MiPerfil />
                </div>

            </div>
        </div>
    );
}