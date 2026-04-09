import { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";


export const Error = () =>{
   const navegation = useNavigate();

   const regresar = (even:MouseEvent)=>{
    navegation(-1)
   }
    return(
        <div className="d-flex justify-content-center mt-3">
            <div className="col-md-6">
                <div className="h-100 p-5 text-white bg-dark rounded-3 text-center">
                    <span>
                        <strong style={{fontSize:"150px", fontFamily:"-moz-initial"}}>404</strong>
                    </span>
                    <p className="fw-semiboid">Recurso no encontrado</p>
                    <button className="btn btn-outline-primary" onClick={regresar}> 
                        <i className="fa-solid fa-arrow-left"></i>Regresar
                    </button>
                </div>
            </div>
        </div>
    )
}