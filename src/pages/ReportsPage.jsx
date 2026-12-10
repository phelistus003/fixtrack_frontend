import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ReportsPage() {
  const { user } = useAuth();

  const [reports, setReports] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const [form, setForm] = useState({
    asset: "",
    title: "",
    description: "",
    building: "",
    room: "",
    location_details: "",
    severity: "MEDIUM",
  });

  const isReporter = user?.role === "REPORTER";
  const isSupervisor = user?.role === "SUPERVISOR";

  const loadReports = async () => {
    const response = await api.get("reports/");
    setReports(
      Array.isArray(response.data)
        ? response.data
        : response.data.results || [],
    );
  };

  const loadAssets = async () => {
    const response = await api.get("assets/");
    setAssets(
      Array.isArray(response.data)
        ? response.data
        : response.data.results || [],
    );
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        await loadReports();

        if (isReporter) {
          await loadAssets();
        }
      } catch (err) {
        setError("Unable to load reports. Please refresh and try again.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [isReporter]);

  useEffect(() => {
    const previews = selectedImages.map((image) => URL.createObjectURL(image));

    setImagePreviews(previews);

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedImages]);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("asset", form.asset);
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("building", form.building);
      formData.append("room", form.room);
      formData.append("location_details", form.location_details);
      formData.append("severity", form.severity);

      selectedImages.forEach((image, index) => {
        formData.append(`image_uploads[${index}]`, image);
      });

      await api.post("reports/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setForm({
        asset: "",
        title: "",
        description: "",
        severity: "MEDIUM",
      });

      setSelectedImages([]);

      setMessage("Your report has been submitted successfully.");
      await loadReports();
    } catch (err) {
      const data = err.response?.data;

      setError(
        data?.error ||
          (data ? JSON.stringify(data) : "Unable to submit report."),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files);

    if (files.length > 5) {
      setError("You can upload a maximum of 5 images.");
      event.target.value = "";
      return;
    }

    const invalidImage = files.find((file) => !file.type.startsWith("image/"));

    if (invalidImage) {
      setError("Please select image files only.");
      event.target.value = "";
      return;
    }

    const oversizedImage = files.find((file) => file.size > 5 * 1024 * 1024);

    if (oversizedImage) {
      setError("Each image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setSelectedImages(files);
    event.target.value = "";
  };

  const handleDecision = async (reportId, decision) => {
    setError("");
    setMessage("");

    try {
      await api.post(`reports/${reportId}/${decision}/`);
      setMessage(
        `Report ${decision === "approve" ? "approved" : "rejected"} successfully.`,
      );
      await loadReports();
    } catch (err) {
      setError(
        err.response?.data?.error || `Unable to ${decision} this report.`,
      );
    }
  };

  if (loading) {
    return <p>Loading reports...</p>;
  }

  return (
    <section className="module-page">
      <div className="module-heading">
        <div>
          <h1>Reports</h1>
          <p>Manage reported broken and faulty assets.</p>
        </div>
      </div>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      {isReporter && (
        <div className="module-panel">
          <h2>Submit a New Report</h2>

          <form className="report-form" onSubmit={handleSubmit}>
            <label htmlFor="asset">Select Asset</label>
            <select
              id="asset"
              name="asset"
              value={form.asset}
              onChange={handleChange}
              required
            >
              <option value="">Choose an asset</option>
              {assets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.asset_number} - {asset.name}
                </option>
              ))}
            </select>

            <label htmlFor="title">Issue Title</label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Projector not displaying"
              required
            />

            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the problem..."
              rows="4"
              required
            />
            <label htmlFor="building">Building</label>
            <input
              id="building"
              name="building"
              value={form.building}
              onChange={handleChange}
              placeholder="e.g. Main Administration Block"
            />

            <label htmlFor="room">Room / Office</label>
            <input
              id="room"
              name="room"
              value={form.room}
              onChange={handleChange}
              placeholder="e.g. Room 204"
            />

            <label htmlFor="location_details">
              Additional Location Details
            </label>
            <textarea
              id="location_details"
              name="location_details"
              value={form.location_details}
              onChange={handleChange}
              placeholder="e.g. Near the main entrance, next to the stairs..."
              rows="3"
            />

            <label htmlFor="severity">Severity</label>
            <select
              id="severity"
              name="severity"
              value={form.severity}
              onChange={handleChange}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <label htmlFor="report-images">Pictures of the Broken Item</label>

            <input
              id="report-images"
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              onChange={handleImageChange}
            />

            <p className="form-hint">
              Upload up to 5 pictures. Maximum 5 MB per picture.
            </p>

            {imagePreviews.length > 0 && (
              <div className="image-preview-container">
                {imagePreviews.map((preview, index) => (
                  <div key={preview} className="image-preview">
                    <img
                      src={preview}
                      alt={`Broken item preview ${index + 1}`}
                      style={{
                        width: "120px",
                        height: "100px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </div>
                ))}
              </div>
            )}

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Report"}
            </button>
          </form>
        </div>
      )}

      <div className="module-panel">
        <h2>{isReporter ? "My Submitted Reports" : "Reported Issues"}</h2>

        {reports.length === 0 ? (
          <p>No reports available yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Asset</th>
                  <th>Location</th>
                  <th>Severity</th>
                  <th>Status</th>
                  {isSupervisor && <th>Actions</th>}
                </tr>
              </thead>

              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <strong>{report.title}</strong>

                      {report.images?.length > 0 && (
                        <div className="report-images">
                          {report.images.map((image) => (
                            <a
                              key={image.id}
                              href={image.image}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                src={image.image}
                                alt="Reported broken item"
                                style={{
                                  width: "70px",
                                  height: "60px",
                                  objectFit: "cover",
                                  borderRadius: "6px",
                                  margin: "5px",
                                }}
                              />
                            </a>
                          ))}
                        </div>
                      )}
                    </td>
                    <td>{report.asset}</td>
                    <td>
                      <strong>{report.building || "Not specified"}</strong>
                      <br />
                      {report.room && <span>{report.room}</span>}
                      {report.location_details && (
                        <p>{report.location_details}</p>
                      )}
                    </td>
                    <td>
                      <span
                        className={`severity ${report.severity?.toLowerCase()}`}
                      >
                        {report.severity}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status ${report.status?.toLowerCase()}`}
                      >
                        {report.status?.replaceAll("_", " ")}
                      </span>
                    </td>

                    {isSupervisor && (
                      <td>
                        {report.status === "PENDING" ? (
                          <div className="table-actions">
                            <button
                              className="approve-button"
                              onClick={() =>
                                handleDecision(report.id, "approve")
                              }
                            >
                              Approve
                            </button>
                            <button
                              className="reject-button"
                              onClick={() =>
                                handleDecision(report.id, "reject")
                              }
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          "—"
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default ReportsPage;
