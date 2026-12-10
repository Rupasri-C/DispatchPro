import { useNavigate } from "react-router-dom";

function Profile() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">

                <h1 className="text-3xl font-bold text-gray-800 mb-8">
                    My Profile
                </h1>

                <div className="flex flex-col items-center mb-8">

                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-4xl text-blue-700 font-bold">
                        U
                    </div>

                    <h2 className="text-xl font-semibold mt-4">
                        User Name
                    </h2>

                    <p className="text-gray-500">
                        user@example.com
                    </p>

                </div>

                <div className="space-y-5">

                    <div>
                        <label className="text-sm text-gray-500">Full Name</label>
                        <p className="font-medium text-gray-800">User Name</p>
                    </div>

                    <div>
                        <label className="text-sm text-gray-500">Email</label>
                        <p className="font-medium text-gray-800">user@example.com</p>
                    </div>

                    <div>
                        <label className="text-sm text-gray-500">Phone Number</label>
                        <p className="font-medium text-gray-800">Not provided</p>
                    </div>

                    <div>
                        <label className="text-sm text-gray-500">Role</label>
                        <p className="font-medium text-gray-800">Vehicle Owner / Company</p>
                    </div>

                </div>

                <div className="flex justify-center mt-10">

                    <button
                        onClick={() => navigate(-1)}
                        className="bg-blue-700 text-white px-8 py-2 rounded-lg hover:bg-blue-800"
                    >
                        Back
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Profile;