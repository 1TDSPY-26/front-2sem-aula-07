import { Link } from "react-router";

export default function Header() {
  return (
    <header className="bg-amber-900 text-amber-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <nav>
          <ul className="flex items-center space-x-2 md:space-x-6 text-sm font-medium">
            <li>
              <Link
                to="/"
                className="px-4 py-2 rounded-lg hover:bg-amber-800 hover:text-white transition-all duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/product"
                className="px-4 py-2 rounded-lg hover:bg-amber-800 hover:text-white transition-all duration-200"
              >
                Produtos
              </Link>
            </li>
            <li>
              <Link
                to="/edit-products/:id"
                className="px-4 py-2 rounded-lg hover:bg-amber-800 hover:text-white transition-all duration-200"
              >
                Editar Produtos
              </Link>
            </li>
            <li>
              <Link
                to="/content"
                className="px-4 py-2 rounded-lg hover:bg-amber-800 hover:text-white transition-all duration-200"
              >
                Conteúdo
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
