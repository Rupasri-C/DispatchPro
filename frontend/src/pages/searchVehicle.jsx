import { useNavigate, useLocation } from "react-router-dom";

function SearchVehicles() {

    const navigate = useNavigate();
    const location = useLocation();

    const searchdata = location.state || {};

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navigation Bar */}
            <nav className="bg-blue-800 text-white p-5 flex justify-between items-center">

                <h1 className="text-2xl font-bold">DispatchPro</h1>

                <button onClick={() => navigate("/companyDashboard")} className="bg-white text-blue-800 px-4 py-2 rounded-lg">
                    Dashboard
                </button>

            </nav>

            <div className="p-8">

                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Available Vehicles
                </h2>

                <p className="text-gray-500 mb-8">
                    Find vehicles based on your transportation requirements.
                </p>

                {/* Search Details */}
                <div className="bg-white p-6 rounded-xl shadow-md mb-6">

                    <h3 className="text-xl font-bold text-blue-700 mb-5">
                        Your Search Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Company Name</p>
                            <h3 className="font-bold">{searchdata.companyname}</h3>
                        </div>

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Vehicle Type</p>
                            <h3 className="font-bold">{searchdata.vehicle}</h3>
                        </div>

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Pickup Location</p>
                            <h3 className="font-bold">{searchdata.pickup}</h3>
                        </div>

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Drop Location</p>
                            <h3 className="font-bold">{searchdata.drop}</h3>
                        </div>

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Required Capacity</p>
                            <h3 className="font-bold">{searchdata.capacity} Tonnes</h3>
                        </div>

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Pickup Date</p>
                            <h3 className="font-bold">{searchdata.date}</h3>
                        </div>

                        <div className="border rounded-lg p-4">
                            <p className="text-gray-500">Required Hours</p>
                            <h3 className="font-bold">{searchdata.hours} Hours</h3>
                        </div>

                    </div>

                </div>

                {/* Available Vehicles */}
                <div className="bg-white p-8 rounded-xl shadow-md">

                    <h3 className="text-xl font-bold text-blue-700 mb-5">
                        Matching Vehicles
                    </h3>

                    <p className="text-center text-gray-500 py-8">
                        No matching vehicles available currently.
                    </p>

                </div>

                {/* Back Button */}
                <div className="mt-6">

                    <button onClick={() => navigate("/companyDashboard")} className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
                        Back to Dashboard
                    </button>

                </div>

            </div>

        </div>
    );
}

export default SearchVehicles;