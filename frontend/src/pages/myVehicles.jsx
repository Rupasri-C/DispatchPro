import { useEffect, useState } from "react";
import API from "../components/api";

function MyVehicles() {

    const [vehicles, setVehicles] = useState([]);

    const getVehicles = async () => {
        try {
            const response = await API.get("/api/vehicle/get");

            if (response.data.success === true) {
                setVehicles(response.data.data);
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getVehicles();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                My Vehicles
            </h2>

            {vehicles.length === 0 ? (
                <p className="text-center text-gray-500">
                    No vehicles added yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {vehicles.map((vehicle) => (
                        <div key={vehicle._id}
                            className="bg-white p-5 rounded-lg shadow hover:shadow-md">

                            <h3 className="text-lg font-bold mb-2 text-blue-700">
                                {vehicle.vehicleName}
                            </h3>

                            <p className="text-gray-600">Vehicle Number: {vehicle.vehicleNumber}</p>
                            <p className="text-gray-600">Vehicle Type: {vehicle.vehicleType}</p>
                            <p className="text-gray-600">Capacity: {vehicle.capacity} Tons</p>
                            <p className="text-gray-600">Price: ₹{vehicle.price}</p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );

}

export default MyVehicles;