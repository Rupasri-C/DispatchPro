import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../components/api";

function AddVehicle() {

    const navigate = useNavigate();
    const location = useLocation();

    const ownerdata = location.state;

    const [vehicledata, setVehicledata] = useState({
        vehicleName: "",
        vehicleNumber: "",
        vehicleType: "",
        capacity: "",
        price: ""
    });

    function handlechange(e) {
        setVehicledata({
            ...vehicledata,
            [e.target.name]: e.target.value
        });
    }
async function handlesubmit(e) {
    e.preventDefault();

    try {
        const response = await API.post("/api/vehicle/add", vehicledata);

        if (response.data.success === true) {
            alert("Vehicle Added Successfully!!");

            navigate("/ownerDashboard", {
                state: ownerdata
            });
        }

    } catch (error) {
        console.log(error.response?.data || error.message);
        alert("Vehicle addition failed");
    }
}
    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">

                <h2 className="text-2xl font-bold text-center mb-6">Add Vehicle</h2>

                <form onSubmit={handlesubmit}>

                    <label className="block font-medium mb-2">Vehicle Name:</label>
                    <input type="text" name="vehicleName" value={vehicledata.vehicleName} onChange={handlechange} required className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                    <label className="block font-medium mb-2">Vehicle Number:</label>
                    <input type="text" name="vehicleNumber" value={vehicledata.vehicleNumber} onChange={handlechange} required className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                    <label className="block font-medium mb-2">Vehicle Type:</label>
                    <select name="vehicleType" value={vehicledata.vehicleType} onChange={handlechange} required className="w-full border border-gray-300 rounded-md p-2 mb-4">
                        <option value="">Select Vehicle</option>
                        <option value="Truck">Truck</option>
                        <option value="Mini Truck">Mini Truck</option>
                        <option value="Lorry">Lorry</option>
                        <option value="Container">Container</option>
                    </select>

                    <label className="block font-medium mb-2">Capacity (in Tons):</label>
                    <input type="number" name="capacity" value={vehicledata.capacity} onChange={handlechange} required className="w-full border border-gray-300 rounded-md p-2 mb-4" />

                    <label className="block font-medium mb-2">Price:</label>
                    <input type="number" name="price" value={vehicledata.price} onChange={handlechange} required className="w-full border border-gray-300 rounded-md p-2 mb-6" />

                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Add Vehicle</button>

                    <button type="button" onClick={() => navigate("/ownerDashboard", { state: ownerdata })} className="w-full bg-gray-500 text-white py-2 rounded-md mt-3 hover:bg-gray-600">Back</button>

                </form>

            </div>

        </div>
    );
}

export default AddVehicle;