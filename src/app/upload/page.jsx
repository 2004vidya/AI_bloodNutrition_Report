"use client";
import FileUpload from "../../components/FileUpload";

export default function UploadPage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Upload Your Blood Report</h2>
      <FileUpload />
    </div>
  );
}
