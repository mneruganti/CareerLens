import React, { useState } from "react";
import axios from "axios";
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';


export default function ProfileAndResume() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle"); // 'idle' | 'uploading' | 'success' | 'error'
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
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("https://httpbin.org/post", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          const progress = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          setUploadProgress(progress);
        },
      });

      setStatus("success");
      setUploadProgress(100);
    } catch {
      setStatus("error");
      setUploadProgress(0);
    }
  }

  return (
    <div className="container mt-4 p-4 border rounded shadow-sm" style={{ maxWidth: "500px" }}>
      <h1 className="text-center p-3">Upload Your Resume</h1>

      {/* File input group */}
      <div className="input-group mb-3">
        <input
          type="file"
          className="form-control"
          id="inputGroupFile"
          onChange={handleFileChange}
        />
        <button
          className="btn btn-primary"
          type="button"
          onClick={handleFileUpload}
          disabled={!file || status === "uploading"}
        >
          Upload
        </button>
      </div>

      {/* File details */}
      {file && (
        <div className="mb-3 small text-muted">
          <p className="mb-1">File name: {file.name}</p>
          <p className="mb-1">Size: {(file.size / 1024).toFixed(2)} KB</p>
          <p className="mb-0">Type: {file.type}</p>
        </div>
      )}

      {/* Progress bar */}
      {status === "uploading" && (
        <div className="container mt-5">
             <h4>Upload Progress: {uploadProgress}%</h4>
             <div className="progress" style={{ height: "20px" }}>
               <div
                 className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                 role="progressbar"
                 style={{ width: `${uploadProgress}%` }}
                 aria-valuenow={uploadProgress}
                 aria-valuemin="0"
                 aria-valuemax="100"
               ></div>
             </div>
           </div>
      )}

      {/* Status messages */}
      {status === "success" && (
        <div className="alert alert-success d-flex align-items-center" role="alert">
          <i
            className="bi bi-check-circle-fill flex-shrink-0 me-2 text-success"
            role="img"
            aria-label="Success:"
            style={{ fontSize: "1.5rem"}}
            >
          </i>
          <div>
          File uploaded successfully!
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="alert alert-danger py-2">
        Upload failed. Please try again.
        </div>
      )}
    </div>
  );
}
