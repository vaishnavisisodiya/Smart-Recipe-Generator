import React, { useState, useRef } from 'react';
import { validateImageFile } from '../services/aiService';
import '../styles/ImageUpload.css';

function ImageUpload({ onImageUpload, disabled }) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (disabled) return;

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      await processFile(files[0]);
    }
  };

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      await processFile(files[0]);
    }
  };

  const processFile = async (file) => {
    try {
      // Validate file
      validateImageFile(file);

      // Show preview
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);

      // Upload and process
      setUploading(true);
      await onImageUpload(file);
      
    } catch (error) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="image-upload-container">
      <h3>📸 Upload Ingredient Photo (AI Recognition)</h3>
      
      {!preview ? (
        <div
          className={`upload-zone ${dragActive ? 'drag-active' : ''} ${disabled ? 'disabled' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <div className="upload-icon">
            {uploading ? '⏳' : '📷'}
          </div>
          <p className="upload-text">
            {uploading ? 'Analyzing image...' : 'Click or drag image here'}
          </p>
          <p className="upload-subtext">
            AI will detect ingredients from your photo
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={disabled}
            style={{ display: 'none' }}
          />
        </div>
      ) : (
        <div className="preview-container">
          <img src={preview} alt="Preview" className="preview-image" />
          <button 
            className="clear-preview-btn"
            onClick={clearPreview}
            disabled={uploading}
          >
            ✕ Remove
          </button>
          {uploading && (
            <div className="processing-overlay">
              <div className="spinner-small"></div>
              <p>Detecting ingredients...</p>
            </div>
          )}
        </div>
      )}

      <div className="upload-tips">
        <p>💡 Tips for best results:</p>
        <ul>
          <li>Use clear, well-lit photos</li>
          <li>Show ingredients clearly</li>
          <li>Avoid cluttered backgrounds</li>
        </ul>
      </div>
    </div>
  );
}

export default ImageUpload;
