import { useLocation, useNavigate } from "react-router-dom";

function OwnerDashboard() {

    const location = useLocation();
    const navigate = useNavigate();

    const ownerdata = location.state;

    return (
        <div className="min-h-screen bg-blue-100 flex flex-col items-center p-8">

            <div className="container mx-auto bg-blue-500 px-4 py-6 text-white rounded-xl shadow-lg text-center">
                <h1 className="text-2xl font-bold">Vehicle Owner Dashboard</h1>
                <p className="mt-4 text-xl"> Welcome! , {ownerdata?.name}!</p>

                <h2 className="text-xl font-medium mt-4">Manage Your Vehicles</h2>
            </div>

            <div className="flex flex-col gap-5 w-80 mt-8">
                <button onClick={() => navigate("/addVehicle", {
                        state: ownerdata})}
                    className="bg-teal-600 text-white p-4 rounded-lg font-bold text-lg hover:bg-teal-700 shadow-md">
                    Add Vehicle</button>

            <button  onClick={() => navigate("/myVehicles")}
            className="bg-blue-600 text-white p-3 rounded-md"> My Vehicles</button>

                <button onClick={() => navigate("/bookingRequests", {
                        state: ownerdata})}
                    className="bg-teal-600 text-white p-4 rounded-lg font-bold text-lg hover:bg-teal-700 shadow-md">
                    Booking Requests</button>
            </div>
        </div>
    );
}
export default OwnerDashboard;