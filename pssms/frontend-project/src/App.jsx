import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";
import Login from "./pages/Login.jsx";
import Cars from "./pages/Cars.jsx";
import ParkingSlots from "./pages/ParkingSlots.jsx";
import ParkingRecords from "./pages/ParkingRecords.jsx";
import Payments from "./pages/Payments.jsx";
import Reports from "./pages/Reports.jsx";

const Layout = () => {
  const location = useLocation();
  const showNavbar = location.pathname !== "/";
  return (
    <>
    {showNavbar && <Navbar />}
    <div className="p-6">
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/cars" element={<Cars/>}/>
        <Route path="parking-slots" element={<ParkingSlots/>}/>
        <Route path="parking-records" element={<ParkingRecords/>}/>
        <Route path="payments" element={<Payments/>}/>
        <Route path="reports" element={<Reports/>}/>
      </Routes>
    </div>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
    <Layout/>
    </BrowserRouter>
  );
;}

export default App