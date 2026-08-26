
import { Outlet } from "react-router";
import Cabecalho from "./components/Cabecalho/Cabecalho";
import Rodape from "./components/Rodape/Rodape";

export default function App() {
  //Declarar constantes e variáveis

  const sobreNome1:string = "Carlos";
  const sobreNome2:string = "de Jesus";



  return ( 
    <div>
        <Cabecalho/>
          <Outlet/>
        <Rodape/>
    </div>
  );

}


{/* <Ale sobreNome={{a:"Carlos",b:"de Jesus"}}/> */}