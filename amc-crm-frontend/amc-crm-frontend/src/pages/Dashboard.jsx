function Dashboard() {
  return (
    <div>

      <h1>Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Customers</h3>
          <p>25</p>
        </div>

        <div className="card">
          <h3>Active AMC</h3>
          <p>18</p>
        </div>

        <div className="card">
          <h3>Upcoming Services</h3>
          <p>5</p>
        </div>

        <div className="card">
          <h3>Open Complaints</h3>
          <p>3</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;