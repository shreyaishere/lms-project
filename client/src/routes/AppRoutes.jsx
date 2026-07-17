import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login/Login";
import RegisterStep1 from "../pages/Register/RegisterStep1";
import RegisterStep2 from "../pages/Register/RegisterStep2";
import RegisterStep3 from "../pages/Register/RegisterStep3";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterStep1 />} />
      <Route path="/register/details" element={<RegisterStep2 />} />
      <Route path="/register/verification" element={<RegisterStep3 />} />
    </Routes>
  );
}

export default AppRoutes;
