import React, { useState } from "react";

const ProfileAndResume = () => {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpload = () => {
    if (selectedFile) {
      alert(`Uploading: ${selectedFile.name}`);
      // TODO: Add your backend upload logic here later
    } else {
      alert("Please select a file first!");
    }
  };

  return (
    <div className="upload-section">
      <h3>Upload Your Resume</h3>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>

      {selectedFile && <p>Selected file: {selectedFile.name}</p>}
    </div>
  );
};

export default ProfileAndResume;
