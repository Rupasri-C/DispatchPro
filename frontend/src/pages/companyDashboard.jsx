import { useNavigate } from "react-router-dom";

function CompanyDashboard() {

    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        const formdata = {
            companyname: e.target.companyname.value,
            pickup: e.target.pickup.value,
            drop: e.target.drop.value,
            vehicle: e.target.vehicle.value,
            capacity: e.target.capacity.value,
            date: e.target.date.value,
            hours: e.target.hours.value
        };

        console.log("Company Search Data:", formdata);

        navigate("/searchVehicle", {
            state: formdata
        });
    }

    return (
        <div className="min-h-screen bg-gray-100">

            <nav className="bg-blue-700 text-white p-5 flex justify-between">
                <h1 className="text-2xl font-bold">DispatchPro</h1>
                <button onClick={() => navigate("/login")} className="bg-white text-blue-700 px-4 py-2 rounded-lg">
                    Logout
                </button>
            </nav>

            <div className="p-8">

                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Company Dashboard
                </h2>

                <p className="text-gray-500 mb-8">
                    Search and book vehicles according to your transportation requirements.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="bg-white p-6 rounded-xl shadow-md mb-6">

                        <h3 className="text-xl font-bold text-blue-700 mb-5">
                            Company Details
                        </h3>

                        <label className="block font-medium mb-2">Company Name</label>
                        <input type="text" name="companyname" placeholder="Enter company name" required className="w-full border border-gray-300 rounded-lg p-3" />

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md mb-6">

                        <h3 className="text-xl font-bold text-blue-700 mb-5">
                            Route Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block font-medium mb-2">Pickup Location</label>
                                <input type="text" name="pickup" placeholder="Enter pickup location" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>

                            <div>
                                <label className="block font-medium mb-2">Drop Location</label>
                                <input type="text" name="drop" placeholder="Enter drop location" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>

                        </div>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md mb-6">

                        <h3 className="text-xl font-bold text-blue-700 mb-5">
                            Vehicle Requirements
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block font-medium mb-2">Vehicle Type</label>
                                <select name="vehicle" required className="w-full border border-gray-300 rounded-lg p-3">
                                    <option value="">Select Vehicle</option>
                                    <option value="Mini Truck">Mini Truck</option>
                                    <option value="Truck">Truck</option>
                                    <option value="Container">Container</option>
                                    <option value="Tempo">Tempo</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-medium mb-2">Required Capacity (Tonnes)</label>
                                <input type="number" name="capacity" placeholder="Enter capacity" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>

                        </div>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md mb-6">

                        <h3 className="text-xl font-bold text-blue-700 mb-5">
                            Schedule Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block font-medium mb-2">Pickup Date</label>
                                <input type="date" name="date" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>

                            <div>
                                <label className="block font-medium mb-2">Required Hours</label>
                                <input type="number" name="hours" placeholder="Enter hours" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>

                        </div>

                    </div>

                    <div className="flex justify-center">
                        <button type="submit" className="bg-blue-700 text-white px-10 py-3 rounded-lg font-semibold hover:bg-blue-800 shadow-md">
                            Search Vehicles
                        </button>
                    </div>

                    <button onClick={() => navigate("/myBookings")} className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 mt-5">
                    My Bookings
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CompanyDashboard;