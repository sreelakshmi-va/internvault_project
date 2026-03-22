import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  // Dummy applied internships with status
  const appliedInternships = [
    { title: "Frontend Intern", company: "Google", status: "Approved" },
    { title: "Backend Intern", company: "Amazon", status: "Pending" },
    { title: "Data Intern", company: "Microsoft", status: "Rejected" }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "status-approved";
      case "Pending":
        return "status-pending";
      case "Rejected":
        return "status-rejected";
      default:
        return "";
    }
  };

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
              👤 Student Dashboard
            </h1>
            <p className="text-lg text-secondary">
              Manage your internship applications and track their status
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

        <div className="flex justify-center" style={{ marginBottom: "var(--spacing-2xl)" }}>
          <button
            onClick={() => navigate("/view", { state: { isAdmin: false } })}
            className="btn btn-primary"
            style={{ padding: "var(--spacing-md) var(--spacing-xl)" }}
          >
            📋 Browse Internships
          </button>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-primary text-center" style={{ marginBottom: "var(--spacing-lg)" }}>
            📄 My Applications
          </h2>
          <div className="grid grid-cols-1 grid-cols-2 grid-cols-3" style={{ gap: "var(--spacing-lg)" }}>
            {appliedInternships.map((item, index) => (
              <div key={index} className="card">
                <div className="card-header">
                  <h3 className="card-title" style={{ margin: 0 }}>{item.title}</h3>
                  <p className="text-secondary" style={{ margin: "var(--spacing-xs) 0 0 0" }}>
                    {item.company}
                  </p>
                </div>
                <div className="card-content">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-secondary">Status:</span>
                    <span className={`status-badge ${getStatusClass(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;