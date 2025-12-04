import React, { useState } from "react";
import axios from "axios";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ProfileAndResume.css"; // ✅ new CSS file

export default function ProfileAndResume() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (event) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
      setStatus("idle");
      setUploadProgress(0);
    }
  };

async function handleFileUpload() {
  if (!file) return;

  setStatus("uploading");

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await axios.post(
      "http://localhost:5000/api/parse-resume",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) =>
          setUploadProgress(Math.round((e.loaded * 100) / e.total)),
      }
    );

    console.log("Parsed resume:", res.data);

    setStatus("success");
  } catch (err) {
    setStatus("error");
  }
}


  return (
    <div className="resume-wrapper">
      <div className="resume-card">
        <h1 className="resume-title">
          <i className="bi bi-file-earmark-person-fill me-2"></i>
          Upload Your Resume
        </h1>

        <div className="upload-box">
          <div className="input-group">
            <input
              type="file"
              className="form-control custom-file-input"
              id="inputGroupFile"
              onChange={handleFileChange}
            />
            <button
              className="upload-btn"
              type="button"
              onClick={handleFileUpload}
              disabled={!file || status === "uploading"}
            >
              🚀 Upload
            </button>
          </div>
        </div>

        {/* File details */}
        {file && (
          <div className="file-details">
            <p><strong>📄 File name:</strong> {file.name}</p>
            <p><strong>💾 Size:</strong> {(file.size / 1024).toFixed(2)} KB</p>
            <p><strong>📑 Type:</strong> {file.type}</p>
          </div>
        )}

        {/* Upload progress */}
        {status === "uploading" && (
          <div className="progress-container">
            <p>Uploading... {uploadProgress}%</p>
            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Status messages */}
        {status === "success" && (
          <div className="alert success-alert">
            <i className="bi bi-check-circle-fill me-2"></i>
            File uploaded successfully!
          </div>
        )}
        {status === "error" && (
          <div className="alert error-alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            Upload failed. Please try again.
          </div>
        )}
      </div>
    </div>
  );
}
