import { Routes, Route, Navigate } from "react-router-dom";
import ClientLayout from "./components/ClientLayout.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import Catalog from "./pages/Catalog.jsx";
import MyRentals from "./pages/MyRentals.jsx";
import Register from "./pages/Register.jsx";
import AdminCars from "./pages/AdminCars.jsx";
import AdminDeals from "./pages/AdminDeals.jsx";
import AdminClients from "./pages/AdminClients.jsx";
import AdminReports from "./pages/AdminReports.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route index element={<Catalog />} />
        <Route path="my" element={<MyRentals />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminCars />} />
        <Route path="deals" element={<AdminDeals />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
