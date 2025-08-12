import React, { useState } from "react";
import { LoadingOutlined, PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { Upload, message } from "antd";

type FileType = File;

// Utility function to convert file to Base64
const getBase64 = (img: FileType, callback: (url: string) => void) => {
  const reader = new FileReader();
  reader.addEventListener("load", () => callback(reader.result as string));
  reader.readAsDataURL(img);
};

// Function to validate the file before upload
const beforeUpload = (file: FileType) => {
  const isJpgOrPng = file.type === "image/jpeg" || file.type === "image/png";
  if (!isJpgOrPng) {
    message.error("You can only upload JPG/PNG file!");
    return false;
  }
  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!isLt2M) {
    message.error("Image must smaller than 2MB!");
    return false;
  }
  return true;
};

const UploadFile: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleChange = (info: { file: FileType }) => {
    const file = info.file;

    // Validate file
    const isValid = beforeUpload(file);
    if (!isValid) return;

    // Convert file to Base64 for preview immediately
    getBase64(file, (url) => {
      setImageUrl(url);
    });

    // Simulate upload progress
    setLoading(true);
    setProgress(0);

    const fakeUpload = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setLoading(false);
          return 100;
        }
        return prev + 5; // Increase progress by 5% every tick
      });
    }, 100); // Simulate a 100ms interval per tick
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the file selection
    setImageUrl(null); // Reset image URL to remove the preview
  };

  const uploadButton = (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
      }}
    >
      {loading ? <LoadingOutlined style={{ fontSize: 24 }} /> : <PlusOutlined style={{ fontSize: 24 }} />}
    </div>
  );

  return (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
      {/* Upload Component */}
      <Upload
        name="avatar"
        listType="picture-card"
        className="avatar-uploader"
        showUploadList={false}
        beforeUpload={beforeUpload}
        customRequest={({ file }) => handleChange({ file: file as FileType })}
      >
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {imageUrl && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundImage: `url(${imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: loading ? 0.1 : 1,
                  transition: "opacity 0.3s ease",
                  borderRadius: "8px",
                }}
              />
              {!loading? (
                 <button
                 onClick={handleDelete}
                 style={{
                   position: "absolute",
                   top: "8px",
                   right: "8px",
                   backgroundColor: "rgba(0, 0, 0, 0.5)",
                   color: "white",
                   border: "none",
                   borderRadius: "50%",
                   width: "32px",
                   height: "32px",
                   display: "flex",
                   justifyContent: "center",
                   alignItems: "center",
                   cursor: "pointer",
                 }}
               >
                 <DeleteOutlined />
               </button>
              ) : " "}
            </>
          )}
          {loading && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "rgba(0, 0, 0, 0.2)",
                color: "white",
                borderRadius: "8px",
                fontSize: "10px",
                fontWeight: "bold",
              }}
            >
              {/* Progress Bar */}
              <div
                style={{
                  width: "80%",
                  height: "8px",
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                  border: "2px solid white",
                  borderRadius: "4px",
                  marginBottom: "8px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: "100%",
                    backgroundColor: "#4caf50",
                    borderRadius: "4px",
                    transition: "width 0.1s ease-in-out",
                  }}
                ></div>
              </div>
              Uploading... {progress}%
            </div>
          )}
          {!imageUrl && !loading && uploadButton}
        </div>
      </Upload>
    </div>
  );
};

export default UploadFile;