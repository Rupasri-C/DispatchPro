import { BrowserRouter, Routes, Route}  from "react-router-dom";

import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import OwnerDashboard from "./pages/ownerDashboard";
import CompanyDashboard from "./pages/companyDashboard";
import AddVehicle from "./pages/addVehicle";
import SearchVehicle from "./pages/searchVehicle";
import BookingRequests from "./pages/bookingRequests";
import MyBookings from "./pages/myBookings";
import Profile from "./pages/profile";
import AdminLayout from "./pages/Admin/adminLayout";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminUserdetails from "./pages/Admin/userdetails.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/owner-dashboard" element={<OwnerDashboard />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
        <Route path="/add-vehicle" element={<AddVehicle />} />
        <Route path="/search-vehicle" element={<SearchVehicle />} />
        <Route path="/booking-requests" element={<BookingRequests />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/profile" element={<Profile />} />   
        <Route path="/admin" element={<AdminLayout/>}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard/>}/>
          <Route path="userdetails" element={<AdminUserdetails/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
