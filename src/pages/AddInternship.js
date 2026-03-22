import { useState } from "react";

function AddInternship() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !company || !location) {
      alert("Please fill in all fields");
      return;
    }
    alert("Internship Added Successfully! (Frontend Demo)");
    // Reset form
    setTitle("");
    setCompany("");
    setLocation("");
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="text-center" style={{ marginBottom: "var(--spacing-2xl)" }}>
          <h1 className="text-3xl font-bold text-primary" style={{ marginBottom: "var(--spacing-md)" }}>
            ➕ Add New Internship
          </h1>
          <p className="text-lg text-secondary">
            Create internship opportunities for students
          </p>
        </div>

        <div className="flex justify-center">
          <div className="card" style={{ maxWidth: "500px", width: "100%" }}>
            <div className="card-header">
              <h2 className="card-title" style={{ margin: 0 }}>Internship Details</h2>
            </div>
            <div className="card-content">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Frontend Developer Intern"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Google, Microsoft"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Remote, Bangalore, New York"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                  🚀 Add Internship
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddInternship;