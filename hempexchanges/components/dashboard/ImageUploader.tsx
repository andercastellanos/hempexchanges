"use client";

import { useCallback, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import Image from "next/image";

type UploadFolder =
  | "products"
  | "store-logos"
  | "store-banners"
  | "coa-documents";

interface ImageUploaderProps {
  folder: UploadFolder;
  multiple?: boolean;
  maxFiles?: number;
  accept?: string;
  value: string[];
  onChange: (urls: string[]) => void;
  label?: string;
  aspectHint?: string;
}

interface FileUploadState {
  id: string;
  file: File;
  progress: number; // 0–100
  url: string | null;
  error: string | null;
}

interface SignatureResponse {
  signature: string;
  timestamp: number;
  cloudName: string;
  apiKey: string;
  folder: string;
}

interface CloudinaryUploadResponse {
  secure_url: string;
}

function isPdf(file: File): boolean {
  return file.type === "application/pdf";
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export default function ImageUploader({
  folder,
  multiple = false,
  maxFiles = 10,
  accept,
  value,
  onChange,
  label,
  aspectHint,
}: ImageUploaderProps) {
  const [uploads, setUploads] = useState<FileUploadState[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isUploading = uploads.some((u) => u.url === null && u.error === null);
  const canAcceptMore = value.length + uploads.filter((u) => u.url !== null).length < maxFiles;

  const uploadFile = useCallback(
    async (file: File, uploadId: string) => {
      try {
        // Step 1: get signed params from our API
        const sigRes = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ folder }),
        });

        if (!sigRes.ok) {
          throw new Error("Failed to get upload signature");
        }

        const sigData: SignatureResponse = await sigRes.json() as SignatureResponse;

        // Step 2: upload directly to Cloudinary
        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", sigData.apiKey);
        formData.append("timestamp", String(sigData.timestamp));
        formData.append("signature", sigData.signature);
        formData.append("folder", sigData.folder);
        formData.append("eager", "c_fill,w_800,h_800,q_auto,f_auto");

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sigData.cloudName}/image/upload`,
          { method: "POST", body: formData },
        );

        if (!uploadRes.ok) {
          throw new Error("Cloudinary upload failed");
        }

        const uploadData: CloudinaryUploadResponse = await uploadRes.json() as CloudinaryUploadResponse;

        setUploads((prev) =>
          prev.map((u) =>
            u.id === uploadId ? { ...u, url: uploadData.secure_url, progress: 100 } : u,
          ),
        );

        // Merge into parent value
        onChange(
          multiple
            ? [...value, uploadData.secure_url]
            : [uploadData.secure_url],
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Upload failed";
        setUploads((prev) =>
          prev.map((u) =>
            u.id === uploadId ? { ...u, error: message, progress: 0 } : u,
          ),
        );
      }
    },
    [folder, multiple, onChange, value],
  );

  const handleFiles = useCallback(
    (files: FileList | File[]) => {
      if (isUploading || !canAcceptMore) return;

      const fileArray = Array.from(files).slice(
        0,
        maxFiles - value.length,
      );

      const newUploads: FileUploadState[] = fileArray.map((file) => ({
        id: generateId(),
        file,
        progress: 0,
        url: null,
        error: null,
      }));

      setUploads((prev) => [...prev, ...newUploads]);

      for (const upload of newUploads) {
        void uploadFile(upload.file, upload.id);
      }
    },
    [isUploading, canAcceptMore, maxFiles, value.length, uploadFile],
  );

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragOver(false);
      if (event.dataTransfer.files.length > 0) {
        handleFiles(event.dataTransfer.files);
      }
    },
    [handleFiles],
  );

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files.length > 0) {
        handleFiles(event.target.files);
        // reset so same file can be re-selected
        event.target.value = "";
      }
    },
    [handleFiles],
  );

  const removeUrl = useCallback(
    (url: string) => {
      onChange(value.filter((v) => v !== url));
    },
    [onChange, value],
  );

  const removeUpload = useCallback((id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  }, []);

  const inProgressUploads = uploads.filter((u) => u.url === null && u.error === null);
  const failedUploads = uploads.filter((u) => u.error !== null);

  return (
    <div className="space-y-3">
      {label && (
        <p className="text-xs uppercase tracking-widest text-stone-500">
          {label}
        </p>
      )}

      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        aria-label={label ?? "Upload files"}
        onClick={() => !isUploading && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!isUploading) inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isUploading) setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center gap-2 border border-dashed py-8 px-6 text-center transition-colors cursor-pointer select-none ${
          isUploading
            ? "border-stone-200 bg-stone-50 cursor-not-allowed opacity-60"
            : isDragOver
              ? "border-[#9E7E3A] bg-[#9E7E3A]/5"
              : "border-stone-300 bg-[#F5F0E8] hover:border-[#9E7E3A] hover:bg-[#9E7E3A]/5"
        }`}
      >
        <Upload size={20} className="text-[#9E7E3A]" />
        <p className="text-sm text-stone-600">
          {isUploading
            ? "Uploading…"
            : "Drop files here or click to browse"}
        </p>
        {aspectHint && (
          <p className="text-xs text-stone-400">{aspectHint}</p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple={multiple}
        accept={accept}
        className="sr-only"
        onChange={handleInputChange}
        aria-hidden="true"
      />

      {/* In-progress slots */}
      {inProgressUploads.length > 0 && (
        <div className="space-y-2">
          {inProgressUploads.map((u) => (
            <div
              key={u.id}
              className="border border-stone-200 bg-[#F5F0E8] p-3 animate-pulse"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-stone-500 truncate max-w-[80%]">
                  {u.file.name}
                </span>
                <span className="text-xs text-stone-400">Uploading…</span>
              </div>
              <div className="h-1 bg-stone-200 w-full">
                <div
                  className="h-full bg-[#9E7E3A] transition-all duration-300"
                  style={{ width: `${u.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error messages */}
      {failedUploads.length > 0 && (
        <div className="space-y-1">
          {failedUploads.map((u) => (
            <div key={u.id} className="flex items-center justify-between gap-2">
              <p className="text-xs text-red-500">
                {u.file.name}: {u.error}
              </p>
              <button
                type="button"
                onClick={() => removeUpload(u.id)}
                className="text-red-400 hover:text-red-600"
                aria-label="Dismiss error"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Uploaded thumbnails */}
      {value.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {value.map((url) => {
            const isPdfUrl = url.toLowerCase().endsWith(".pdf");
            const filename = url.split("/").pop() ?? "document.pdf";

            return (
              <div key={url} className="relative group">
                {isPdfUrl ? (
                  <div className="aspect-square border border-stone-200 bg-[#F5F0E8] flex flex-col items-center justify-center gap-1 p-2">
                    <FileText size={24} className="text-[#9E7E3A]" />
                    <p className="text-[10px] text-stone-500 text-center break-all leading-tight line-clamp-2">
                      {filename}
                    </p>
                  </div>
                ) : (
                  <div className="aspect-square border border-stone-200 overflow-hidden">
                    <Image
                      src={url}
                      alt="Uploaded file"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => removeUrl(url)}
                  aria-label="Remove file"
                  className="absolute top-1 right-1 bg-stone-900/70 text-white p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={10} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
