import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function MyBookings() {

    const navigate = useNavigate();
    const location = useLocation();

    const companydata = location.state;

    const [bookingdata, setBookingdata] = useState([]);

    return (
        <div className="min-h-screen bg-gray-100">

            <nav className="bg-blue-800 text-white p-5 flex justify-between items-center">

                <h1 className="text-2xl font-bold">DispatchPro</h1>

                <button onClick={() => navigate("/companyDashboard", { state: companydata })} className="bg-white text-blue-800 px-4 py-2 rounded-lg">
                    Dashboard
                </button>

            </nav>

            <div className="p-8">

                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    My Bookings
                </h2>

                <p className="text-gray-500 mb-8">
                    View and manage your vehicle booking requests.
                </p>

                <div className="bg-white p-8 rounded-xl shadow-md">

                    <h3 className="text-xl font-bold text-blue-700 mb-5">
                        Booking Details
                    </h3>                    

                </div>

            </div>

        </div>
    );
}

export default MyBookings;