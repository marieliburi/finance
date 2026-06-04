import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<div>Dashboard</div>} />
        <Route path="/transactions" element={<div>Transactions</div>} />
        <Route path="/categories" element={<div>Categories</div>} />
        <Route path="/reports" element={<div>Reports</div>} />
      </Routes>
    </BrowserRouter>
  );
}