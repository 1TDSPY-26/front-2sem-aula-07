import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./global.css";

// Importar os objetos de ROTA:
import { createBrowserRouter, RouterProvider } from "react-router";

// Importar os componentes de ROTA:
import Home from "./routes/Home/index.tsx";
import Products from "./routes/Products/index.tsx";
import EditProducts from "./routes/EditProducts/index.tsx";
import Error from "./routes/Error/index.tsx";
import Content from "./routes/Content/index.tsx";

// Criando uma lista de objeto de rotas

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/product",
        element: <Products />,
      },
      {
        path: "/edit-products/:id",
        element: <EditProducts />
      },
      {
        path: "/content",
        element: <Content />
      }
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
