
import { useEffect, useState } from 'react'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_URL

function App() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    reporter_name: '',
    contact: '',
    incident_type: '',
    description: '',
    barangay: '',
    status: 'Pending',
  })

  // LOAD REPORTS FROM DATABASE
  async function loadReports() {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_BASE_URL}/api/reports`)

      if (!response.ok) {
        throw new Error('Unable to load incident reports.')
      }

      const data = await response.json()
      setReports(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReports()
  }, [])

  // HANDLE INPUT CHANGES
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  // ADD NEW REPORT
  async function addReport(e) {
    e.preventDefault()

    try {
      const response = await fetch(`${API_BASE_URL}/api/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error('Unable to submit report.')
      }

      setForm({
        reporter_name: '',
        contact: '',
        incident_type: '',
        description: '',
        barangay: '',
        status: 'Pending',
      })

      await loadReports()
      alert('Incident report submitted successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // UPDATE REPORT STATUS
  async function updateStatus(id, status) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) {
        throw new Error('Unable to update report.')
      }

      await loadReports()
    } catch (err) {
      alert(err.message)
    }
  }

  // DELETE REPORT
  async function deleteReport(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this report?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Unable to delete report.')
      }

      await loadReports()
      alert('Report deleted successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>BANTAY BARANGAY</h1>
          <p>Incident Record and Management System</p>
        </div>
      </header>

      <main className="container">

        {/* DASHBOARD SUMMARY */}
        <section className="dashboard">
          <div className="summary-card">
            <h3>Total Reports</h3>
            <h2>{reports.length}</h2>
          </div>

          <div className="summary-card">
            <h3>Pending</h3>
            <h2>
              {reports.filter(
                (r) => r.status === 'Pending'
              ).length}
            </h2>
          </div>

          <div className="summary-card">
            <h3>In Progress</h3>
            <h2>
              {reports.filter(
                (r) => r.status === 'In Progress'
              ).length}
            </h2>
          </div>

          <div className="summary-card">
            <h3>Resolved</h3>
            <h2>
              {reports.filter(
                (r) => r.status === 'Resolved'
              ).length}
            </h2>
          </div>
        </section>

        {/* SUBMIT INCIDENT REPORT */}
        <section className="panel">
          <h2>Submit Incident Report</h2>
          <p className="subtitle">
            Enter the details of the incident below.
          </p>

          <form onSubmit={addReport}>
            <div className="form-grid">
              <div>
                <label>Reporter Name</label>
                <input
                  type="text"
                  name="reporter_name"
                  placeholder="Enter full name"
                  value={form.reporter_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Contact Number</label>
                <input
                  type="text"
                  name="contact"
                  placeholder="Enter contact number"
                  value={form.contact}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Incident Type</label>
                <select
                  name="incident_type"
                  value={form.incident_type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select incident type</option>
                  <option value="Theft">Theft</option>
                  <option value="Noise Complaint">Noise Complaint</option>
                  <option value="Accident">Accident</option>
                  <option value="Vandalism">Vandalism</option>
                  <option value="Dispute">Dispute</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label>Barangay</label>
                <input
                  type="text"
                  name="barangay"
                  placeholder="Enter barangay"
                  value={form.barangay}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Incident Description</label>
            <textarea
              name="description"
              placeholder="Describe what happened..."
              value={form.description}
              onChange={handleChange}
              required
            />

            <button className="primary-btn" type="submit">
              Submit Incident Report
            </button>
          </form>
        </section>

        {/* INCIDENT RECORDS */}
        <section className="panel">
          <div className="section-heading">
            <div>
              <h2>Incident Records</h2>
              <p className="subtitle">
                Manage and monitor reported incidents.
              </p>
            </div>

            <button
              className="refresh-btn"
              onClick={loadReports}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          {loading && <p>Loading incident reports...</p>}

          {!loading && !error && reports.length === 0 && (
            <p className="empty">
              No incident reports found.
            </p>
          )}

          {!loading && reports.map((report) => (
            <article className="report-card" key={report.id}>
              <div className="report-heading">
                <h3>{report.incident_type}</h3>

                <span className={`status ${(
                  report.status || 'Pending'
                ).toLowerCase().replaceAll(' ', '-')}`}>
                  {report.status || 'Pending'}
                </span>
              </div>

              <p><strong>Reporter:</strong> {report.reporter_name}</p>
              <p><strong>Contact:</strong> {report.contact}</p>
              <p><strong>Barangay:</strong> {report.barangay}</p>
              <p><strong>Description:</strong> {report.description}</p>

              <div className="report-actions">
                <select
                  value={report.status || 'Pending'}
                  onChange={(e) =>
                    updateStatus(report.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <button
                  className="delete-btn"
                  onClick={() => deleteReport(report.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </section>

      </main>

      <footer>
        <p>Bantay Barangay Incident Record and Management System</p>
      </footer>
    </div>
  )
}

export default App
