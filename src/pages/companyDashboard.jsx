function CompanyDashboard() {
  return (
    <div>
      <h1>Company Dashboard</h1>
      <h2>Find a Vehicle</h2>

      <form>
        <label>Company Name</label>
        <br />
        <input type="text" placeholder="Enter the company name" />

        <br /><br />

        <label>Pickup Location</label>
        <br />
        <input type="text" placeholder="Enter pickup location" />

        <br /><br />

        <label>Drop Location</label>
        <br />
        <input type="text" placeholder="Enter drop location" />

        <br /><br />

        <label>Vehicle Type</label>
        <br />
        <select>
          <option>Select Vehicle</option>
          <option>Mini Truck</option>
          <option>Truck</option>
          <option>Container</option>
          <option>Tempo</option>
        </select>

        <br /><br />

        <label>Required Capacity (Tonnes)</label>
        <br />
        <input type="number" placeholder="Enter capacity" />

        <br /><br />

        <label>Pickup Date</label>
        <br />
        <input type="date" />

        <br /><br />

        <label>Required Hours</label>
        <br />
        <input type="number" placeholder="Enter hours" />

        <br /><br />

        <button type="submit">Search Vehicles</button>
      </form>
    </div>
  );
}

export default CompanyDashboard;