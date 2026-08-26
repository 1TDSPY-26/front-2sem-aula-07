import { Link } from "react-router";

export default function Cabecalho() {

    return (
        <header className="bg-amber-900">
            <nav>
                <ul className="flex justify-around">
                    <li><Link to="/" className="bg-sky-500 hover:bg-sky-700">Home</Link></li>
                    <li><Link to="/produtos">Produto</Link></li>
                    <li><Link to="/conteudo">Conteúdo</Link></li>
                </ul>
            </nav>
        </header>
    )
}