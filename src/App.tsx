
import { BrowserRouter, Route } from 'react-router-dom';
import './App.css';
import { Suspense } from 'react';
import { ToastContainer } from 'react-toastify';
import { Cabecera } from './app/contenedor/cabecera';
import { Ruteo } from './app/routes/routeo';

/* elemento para cargar el componente*/
const cargarComponente=(
  <div className='d-flex justify-content-center mt-5'>
    <button className='btn btn-primary' type='button' disabled>
      <span className='spinner-grow spinner-grow-sm' role='status' aria-hidden="true"></span>
      Cargando...
    </button>
  </div>
)

function App() {
  return (
    <BrowserRouter>
    <ToastContainer/>
      <Suspense fallback={cargarComponente}>
        <Cabecera/>
        <Ruteo/>
      </Suspense>
    </BrowserRouter>    
  );
}

export default App;
