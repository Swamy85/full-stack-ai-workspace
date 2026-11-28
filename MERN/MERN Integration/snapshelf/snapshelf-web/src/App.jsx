import { useEffect, useState } from "react";
import {
  fetchUploads,
  uploadFile,
  getDownloadUrl
} from "./services/uploadService.js";
import "./App.css";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png"
];

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileTypeLabel(mimeType) {
  if (mimeType === "application/pdf") return "PDF";
  if (mimeType === "image/png") return "PNG";
  if (mimeType === "image/jpeg") return "JPG";

  return "FILE";
}

function App() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [uploads, setUploads] = useState([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadUploads() {
    setError("");

    try {
      const data = await fetchUploads();
      setUploads(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUploads();
  }, []);

  function handleFileChange(event) {
    const selectedFile = event.target.files?.[0] || null;

    setFile(selectedFile);
    setError("");
    setMessage("");

    if (!selectedFile) return;

    // Client-side checks improve feedback but are not security controls.
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setError("Choose a PDF, JPG, or PNG file.");
      setFile(null);
      event.target.value = "";
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("The maximum allowed file size is 5 MB.");
      setFile(null);
      event.target.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setError("");
    setMessage("");

    if (!title.trim()) {
      setError("Enter a title for your file.");
      return;
    }

    if (!file) {
      setError("Choose a file before uploading.");
      return;
    }

    setUploading(true);

    try {
      await uploadFile(title.trim(), file);

      setMessage("Your file was uploaded successfully!");
      setTitle("");
      setFile(null);

      // Reset the native file input after a successful upload.
     form.reset();

      await loadUploads();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="SnapShelf home">
          <span className="brand-icon">S</span>
          SnapShelf
        </a>

        <span className="topbar-note">Your personal file library</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">UPLOAD · ORGANIZE · DOWNLOAD</p>
        <h1>Keep your files<br />in one place.</h1>
        <p>
          Upload your documents and images and find them whenever you need them.
        </p>
      </section>

      <section className="workspace">
        <div className="upload-panel">
          <div className="panel-heading">
            <span className="step-badge">01</span>
            <div>
              <h2>Upload a file</h2>
              <p>PDF, JPG, or PNG · Maximum 5 MB</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="field-label" htmlFor="title">
              File title
            </label>

            <input
              id="title"
              type="text"
              placeholder="e.g. My portfolio"
              value={title}
              maxLength={100}
              onChange={(event) => setTitle(event.target.value)}
              required
            />

            <label className="field-label" htmlFor="file">
              Choose your file
            </label>

            <input
              id="file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={handleFileChange}
              required
            />

            {file && (
              <div className="selected-file">
                <span className="file-type">
                  {getFileTypeLabel(file.type)}
                </span>

                <div className="selected-file-info">
                  <strong>{file.name}</strong>
                  <span>{formatFileSize(file.size)}</span>
                </div>
              </div>
            )}

            {error && (
              <p className="feedback error" role="alert">
                {error}
              </p>
            )}

            {message && (
              <p className="feedback success" role="status">
                {message}
              </p>
            )}

            <button className="upload-button" type="submit" disabled={uploading}>
              {uploading ? "Uploading..." : "Upload file →"}
            </button>
          </form>
        </div>

        <div className="library-panel">
          <div className="panel-heading library-heading">
            <span className="step-badge">02</span>
            <div>
              <h2>Your library</h2>
              <p>
                {uploads.length} {uploads.length === 1 ? "file" : "files"} saved
              </p>
            </div>
          </div>

          {loading ? (
            <div className="library-state">Loading your library...</div>
          ) : uploads.length === 0 ? (
            <div className="empty-library">
              <span className="empty-icon">↥</span>
              <h3>No files yet</h3>
              <p>Upload your first file to see it here.</p>
            </div>
          ) : (
            <div className="file-list">
              {uploads.map((item) => (
                <article className="file-row" key={item._id}>
                  <div className="file-type large">
                    {getFileTypeLabel(item.mimeType)}
                  </div>

                  <div className="file-info">
                    <h3>{item.title}</h3>
                    <p className="original-name">{item.originalName}</p>
                    <p>
                      {formatFileSize(item.size)} ·{" "}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <a
                    className="download-link"
                    href={getDownloadUrl(item._id)}
                  >
                    Download
                  </a>
                </article>
              ))}
            </div>
          )}

          {!loading && error && uploads.length === 0 && (
            <button className="retry-button" onClick={loadUploads}>
              Retry loading files
            </button>
          )}
        </div>
      </section>

      <footer className="page-footer">
        SnapShelf · Built with React, Express and MongoDB
      </footer>
    </main>
  );
}

export default App;