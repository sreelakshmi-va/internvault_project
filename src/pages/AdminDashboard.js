import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="flex justify-between items-center" style={{ marginBottom: "var(--spacing-xl)" }}>
          <div className="text-center flex-1">
            <h1 className="text-3xl font-bold text-primary" style={{ marginBottom: "var(--spacing-sm)" }}>
              👨‍💼 Admin Dashboard
            </h1>
            <p className="text-lg text-secondary">
              Manage internships and oversee applications
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="btn btn-error"
            style={{ marginLeft: "var(--spacing-lg)" }}
          >
            🚪 Logout
          </button>
        </div>

        <div className="grid grid-cols-1 grid-cols-2" style={{
          gap: "var(--spacing-lg)",
          maxWidth: "600px",
          margin: "0 auto"
        }}>
          <div className="card text-center">
            <div className="card-header">
              <h3 className="card-title" style={{ margin: 0 }}>➕ Add Internship</h3>
            </div>
            <div className="card-content">
              <p className="text-secondary" style={{ marginBottom: "var(--spacing-md)" }}>
                Create new internship opportunities
              </p>
              <button
                onClick={() => navigate("/add")}
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                Add Internship
              </button>
            </div>
          </div>

          <div className="card text-center">
            <div className="card-header">
              <h3 className="card-title" style={{ margin: 0 }}>📋 View Internships</h3>
            </div>
            <div className="card-content">
              <p className="text-secondary" style={{ marginBottom: "var(--spacing-md)" }}>
                Browse and manage all internships
              </p>
              <button
                onClick={() => navigate("/view", { state: { isAdmin: true } })}
                className="btn btn-secondary"
                style={{ width: "100%" }}
              >
                View Internships
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;