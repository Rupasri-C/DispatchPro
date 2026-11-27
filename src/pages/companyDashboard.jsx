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

    navigate("/search-vehicles", {
      state: formdata
    });
  }

  return (
    <div>
      <h1>Company Dashboard</h1>
      <h2>Find a Vehicle</h2>

      <form onSubmit={handleSubmit}>

        <label>Company Name</label>
        <br />
        <input type="text" name="companyname" placeholder="Enter the company name" required />

        <br /><br />

        <label>Pickup Location</label>
        <br />
        <input type="text" name="pickup" placeholder="Enter pickup location" required />

        <br /><br />

        <label>Drop Location</label>
        <br />
        <input type="text" name="drop" placeholder="Enter drop location" required />

        <br /><br />

        <label>Vehicle Type</label>
        <br />
        <select name="vehicle" required>
          <option value="">Select Vehicle</option>
          <option value="Mini Truck">Mini Truck</option>
          <option value="Truck">Truck</option>
          <option value="Container">Container</option>
          <option value="Tempo">Tempo</option>
        </select>

        <br /><br />

        <label>Required Capacity (Tonnes)</label>
        <br />
        <input type="number" name="capacity" placeholder="Enter capacity" required />

        <br /><br />

        <label>Pickup Date</label>
        <br />
        <input type="date" name="date" required />

        <br /><br />

        <label>Required Hours</label>
        <br />
        <input type="number" name="hours" placeholder="Enter hours" required />

        <br /><br />

        <button type="submit">Search Vehicles</button>

      </form>
    </div>
  );
}

export default CompanyDashboard;