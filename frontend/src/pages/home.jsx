import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Navbar */}
            <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm">

                <h1 className="text-2xl font-bold text-blue-900">
                    VehicleConnect
                </h1>

                <div className="flex items-center gap-6">

                    <button
                        onClick={() => navigate("/")}
                        className="text-gray-700 hover:text-blue-700"
                    >
                        Home
                    </button>

                    <button
                        onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}
                        className="text-gray-700 hover:text-blue-700"
                    >
                        About
                    </button>

                    <button
                        onClick={() => navigate("/login")}
                        className="px-5 py-2 text-blue-700 border border-blue-700 rounded-lg hover:bg-blue-50"
                    >
                        Login
                    </button>

                    <button
                        onClick={() => navigate("/register")}
                        className="px-5 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800"
                    >
                        Register
                    </button>

                </div>

            </nav>


            {/* Hero Section */}
            <section className="text-center py-24 px-6">

                <h1 className="text-5xl font-bold text-gray-900 mb-5">
                    Smart Vehicle Booking Made Simple
                </h1>

                <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
                    Connect vehicle owners and companies through one simple
                    platform. Find vehicles, manage bookings and make
                    transportation easier.
                </p>

                <button
                    onClick={() => navigate("/register")}
                    className="bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800"
                >
                    Get Started
                </button>

            </section>


            {/* About Section */}
            <section id="about" className="py-12 px-8 text-center">

                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    About Our Platform
                </h2>

                <p className="text-gray-600 max-w-2xl mx-auto">
                    Our platform makes vehicle booking easier by bringing
                    vehicle owners and companies together. It provides a
                    convenient way to find vehicles and manage transportation
                    requirements.
                </p>

            </section>


            {/* User Sections */}
            <section className="py-16 px-8">

                <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
                    Who Can Use Our Platform?
                </h2>

                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

                    {/* Vehicle Owner */}
                    <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">

                        <h3 className="text-2xl font-bold text-blue-900 mb-4">
                            Vehicle Owner
                        </h3>

                        <p className="text-gray-600 mb-6">
                            Register your vehicles, manage availability and
                            receive booking requests from companies.
                        </p>

                        <button
                            onClick={() => navigate("/register")}
                            className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
                        >
                            Join as Owner
                        </button>

                    </div>


                    {/* Company */}
                    <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">

                        <h3 className="text-2xl font-bold text-blue-900 mb-4">
                            Company
                        </h3>

                        <p className="text-gray-600 mb-6">
                            Search for suitable vehicles, check availability
                            and send booking requests easily.
                        </p>

                        <button
                            onClick={() => navigate("/register")}
                            className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
                        >
                            Join as Company
                        </button>

                    </div>

                </div>

            </section>


            {/* Footer */}
            <footer className="bg-blue-950 text-white text-center py-6">

                <h2 className="text-lg font-semibold mb-2">
                    VehicleConnect
                </h2>

                <p className="text-gray-300 text-sm">
                    Making vehicle booking simple and convenient.
                </p>

                <p className="text-gray-400 text-sm mt-4">
                    © 2026 VehicleConnect. All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default Home;