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

        <div className="min-h-screen bg-gray-100 p-8">

            <h2 className="text-3xl font-bold text-center mb-8">
                My Vehicles
            </h2>

            {vehicles.length === 0 ? (

                <p className="text-center text-gray-500">
                    No vehicles added yet.
                </p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {vehicles.map((vehicle) => (

                        <div key={vehicle._id} className="bg-white p-6 rounded-lg shadow">

                            <h3 className="text-xl font-bold mb-3">
                                {vehicle.vehicleName}
                            </h3>

                            <p>Vehicle Number: {vehicle.vehicleNumber}</p>

                            <p>Vehicle Type: {vehicle.vehicleType}</p>

                            <p>Capacity: {vehicle.capacity} Tons</p>

                            <p>Price: ₹{vehicle.price}</p>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default MyVehicles;