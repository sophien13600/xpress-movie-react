import { Route, Routes } from "react-router-dom";
import Home from "../views/Home";
import Inscription from "../views/Inscription";
import Connexion from "../views/Connexion";

//mapping : path, component
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/inscription" element={<Inscription />} />
      <Route path="/connexion" element={<Connexion />} />
    </Routes>
  );
};

export default AppRoutes;
