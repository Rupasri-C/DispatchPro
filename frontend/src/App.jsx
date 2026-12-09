import { BrowserRouter, Routes, Route, Navigate}  from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import OwnerDashboard from "./pages/ownerDashboard";
import CompanyDashboard from "./pages/companyDashboard";
import AddVehicle from "./pages/addVehicle";
import SearchVehicle from "./pages/searchVehicle";
import BookingRequests from "./pages/bookingRequests";
import MyBookings from "./pages/myBookings";
import MyVehicles from "./pages/myVehicles";
import Profile from "./pages/profile";
import AdminLayout from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminUserdetails from "./pages/Admin/userdetails.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ownerDashboard" element={<OwnerDashboard />} />
        <Route path="/companyDashboard" element={<CompanyDashboard />} />
        <Route path="/addVehicle" element={<AddVehicle />} />
        <Route path="/myVehicles" element={<MyVehicles />} />
        <Route path="/searchVehicle" element={<SearchVehicle />} />
        <Route path="/bookingRequests" element={<BookingRequests />} />
        <Route path="/myBookings" element={<MyBookings />} />
        <Route path="/profile" element={<Profile />} />   
        <Route path="/Admin" element={<AdminLayout/>}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard/>}/>
          <Route path="userdetails" element={<AdminUserdetails/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
