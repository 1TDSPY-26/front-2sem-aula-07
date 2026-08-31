import { Outlet } from "react-router";
// import Hugo from "./components/Hugo/Hugo"
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <div className="flex flex-col justify-between min-h-dvh">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
