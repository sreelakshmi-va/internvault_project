import { useLocation } from "react-router-dom";

function ViewInternships() {
  const location = useLocation();
  const isAdmin = location.state?.isAdmin || false;

  const dummyData = [
    { title: "Frontend Intern", company: "Google", location: "Remote" },
    { title: "Backend Intern", company: "Amazon", location: "Bangalore" },
    { title: "Data Science Intern", company: "Microsoft", location: "Hyderabad" },
    { title: "Mobile App Intern", company: "Meta", location: "Remote" }
  ];

  const handleApply = (internship) => {
    // Placeholder for apply logic, e.g., API call
    alert(`Applied for ${internship.title} at ${internship.company}`);
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="text-center" style={{ marginBottom: "var(--spacing-2xl)" }}>
          <h1 className="text-3xl font-bold text-primary" style={{ marginBottom: "var(--spacing-md)" }}>
            📋 Available Internships
          </h1>
          <p className="text-lg text-secondary">
            {isAdmin ? "Manage internship listings" : "Find your dream internship opportunity"}
          </p>
        </div>

        <div className="grid grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4" style={{ gap: "var(--spacing-lg)" }}>
          {dummyData.map((item, index) => (
            <div key={index} className="card">
              <div className="card-header">
                <h3 className="card-title" style={{ margin: 0 }}>{item.title}</h3>
                <p className="text-secondary font-semibold" style={{ margin: "var(--spacing-xs) 0 0 0" }}>
                  🏢 {item.company}
                </p>
              </div>
              <div className="card-content">
                <div className="flex items-center gap-sm" style={{ marginBottom: "var(--spacing-md)" }}>
                  <span className="text-secondary">📍</span>
                  <span className="text-sm">{item.location}</span>
                </div>
                {!isAdmin && (
                  <button
                    onClick={() => handleApply(item)}
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                  >
                    🚀 Apply Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ViewInternships;