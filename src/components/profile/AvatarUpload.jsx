import { useState, useRef } from "react";
import { FiCamera, FiTrash2, FiUploadCloud, FiCheck } from "react-icons/fi";
import Loader from "../ui/Loader";

const DEFAULT_AVATAR_URL = "https://res.cloudinary.com/demo/image/upload/default-avatar.png";
const MAX_SIZE_MB = 5;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

const AvatarUpload = ({ avatarUrl, onUpload, onDelete, uploading, deleting }) => {
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const currentUrl = preview || avatarUrl || DEFAULT_AVATAR_URL;
  const isDefault = !avatarUrl || avatarUrl === DEFAULT_AVATAR_URL;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setError(null);
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP images are allowed.");
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File size exceeds maximum limit of ${MAX_SIZE_MB}MB.`);
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
  };

  const handleConfirmUpload = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append("image", selectedFile);
    await onUpload(formData);
    setPreview(null);
    setSelectedFile(null);
  };

  const handleCancelPreview = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(null);
    setSelectedFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to remove your profile picture?")) {
      await onDelete();
      handleCancelPreview();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-paper border border-line shadow-sm font-sans">
      {/* Avatar Image with Camera Overlay */}
      <div className="relative group">
        <div className="w-28 h-28 sm:w-32 sm:h-32 overflow-hidden border-2 border-ink shadow-md bg-white flex items-center justify-center">
          <img
            src={currentUrl}
            alt="Profile Avatar"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {(uploading || deleting) && (
            <div className="absolute inset-0 bg-ink/70 flex items-center justify-center">
              <Loader size="sm" />
            </div>
          )}
        </div>

        {/* Floating Upload Trigger Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || deleting}
          className="absolute bottom-1 right-1 p-2 bg-ink text-white shadow-md hover:bg-black transition-all disabled:opacity-50"
          title="Change Profile Picture"
        >
          <FiCamera size={14} />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/jpg"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Upload Details & Actions */}
      <div className="space-y-3 text-center sm:text-left flex-1">
        <div>
          <h3 className="text-base font-bold font-display text-ink">Profile Picture</h3>
          <p className="text-xs text-muted mt-1">
            Supports JPG, PNG or WEBP (Max {MAX_SIZE_MB}MB). High-resolution square images work best.
          </p>
        </div>

        {error && <p className="text-xs text-rose-600 font-semibold">{error}</p>}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
          {selectedFile ? (
            <>
              <button
                type="button"
                onClick={handleConfirmUpload}
                disabled={uploading}
                className="btn-primary text-xs py-2 px-4"
              >
                <FiCheck size={14} />
                {uploading ? "Uploading..." : "Save Image"}
              </button>
              <button
                type="button"
                onClick={handleCancelPreview}
                disabled={uploading}
                className="btn-outline text-xs py-2 px-4"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading || deleting}
                className="btn-primary text-xs py-2 px-4"
              >
                <FiUploadCloud size={14} />
                Upload New Image
              </button>

              {!isDefault && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={uploading || deleting}
                  className="flex items-center gap-1.5 px-3 py-2 text-rose-600 hover:bg-rose-50 text-xs font-semibold border border-rose-200 transition-colors"
                >
                  <FiTrash2 size={14} />
                  {deleting ? "Removing..." : "Remove"}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvatarUpload;
