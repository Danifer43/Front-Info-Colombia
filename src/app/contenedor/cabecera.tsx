import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/Images/logoColombia.png';

export const Cabecera = () => {

        const navegacion = useNavigate();
      
        const handleLogout = () => {
          localStorage.removeItem('TOKEN_AUTORIZACION');
          alert('You have been logged out');
          navegacion("/");// Redirige a la página de inicio de sesión
        };
        
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">
                    <img src={logo} alt="noLogo" style={{ height: "25px" }} />
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" to="/">Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Servicios</Link>
                        </li>
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Colombia
                            </a>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/region">Regiones</Link></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><Link className="dropdown-item" to="/department/0">
                                    Departamentos</Link></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><Link className="dropdown-item" to="/city/0">Ciudades</Link></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><Link className="dropdown-item" to="/presidente">Presidentes</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Scooters
                            </a>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/AdministrarScooter">Administrar</Link></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><Link className="dropdown-item" to="/ListarScooter">Listar</Link></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><Link className="dropdown-item" to="/CrearScooter">Crear</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link " to="/aboutMe" tabIndex={-1} aria-disabled="true">Acerca de</Link>
                        </li>
                    </ul>
                    <span className='nav-item'>
                        <Link to="/login" className='nav-link text-white'>Inicio de sesion</Link>
                    </span>
                    <button onClick={handleLogout}>cerrar session</button>
                </div>
            </div>
        </nav>
    )
}