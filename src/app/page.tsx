"use client";

import { useState, useRef, useCallback } from "react";

type UploadStatus = "idle" | "uploading" | "success" | "error";

function formatSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0) + " " + units[i];
}

function UploadIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function AlertCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function LoadingSpinner() {
  return (
    <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [message, setMessage] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectFile = useCallback((f: File | null) => {
    if (!f) return;
    setFile(f);
    setStatus("idle");
    setMessage("");
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) selectFile(f);
  }, [selectFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    selectFile(e.target.files?.[0] || null);
  }, [selectFile]);

  const clearFile = useCallback(() => {
    setFile(null);
    setStatus("idle");
    setMessage("");
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  async function upload() {
    if (!file) return;
    setStatus("uploading");
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("Archivo subido exitosamente");
      } else {
        setStatus("error");
        setMessage(data.error || "Error al subir el archivo");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Error de red: " + (err as Error).message);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 h-14 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <span className="font-semibold text-gray-800 text-sm">API Files S3</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-2xl font-bold text-gray-900 mb-1.5">
            Subir archivo
          </h1>
          <p className="text-sm text-gray-500">
            Seleccioná o arrastrá un archivo para subirlo a tu bucket S3
          </p>
        </div>

        {!file ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => inputRef.current?.click()}
            className={`
              relative cursor-pointer rounded-xl border-2 border-dashed p-12
              transition-all duration-250 text-center
              ${dragOver
                ? "border-sky-400 bg-sky-50 shadow-[0_0_0_4px_rgba(56,189,248,0.12)]"
                : "border-gray-200 bg-white hover:border-sky-300 hover:bg-sky-50/50 hover:shadow-md"
              }
            `}
          >
            <input
              ref={inputRef}
              type="file"
              onChange={handleChange}
              className="hidden"
            />
            <div className={`text-gray-400 mb-4 transition-colors duration-250 ${dragOver ? "text-sky-500" : ""}`}>
              <UploadIcon />
            </div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              {dragOver ? "Soltá el archivo aquí" : "Arrastrá tu archivo aquí"}
            </p>
            <p className="text-xs text-gray-400">
              o hacé clic para seleccionar
            </p>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="rounded-xl bg-white shadow-card border border-gray-100 p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <DocumentIcon />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate max-w-[320px]">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {formatSize(file.size)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={clearFile}
                  className="p-1 rounded-md text-gray-300 hover:text-gray-500 hover:bg-gray-100 transition-fast cursor-pointer flex-shrink-0"
                  aria-label="Quitar archivo"
                >
                  <XIcon />
                </button>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={upload}
                disabled={status === "uploading"}
                className={`
                  w-full h-11 rounded-lg text-sm font-semibold
                  flex items-center justify-center gap-2
                  transition-all duration-250 cursor-pointer
                  ${status === "uploading"
                    ? "bg-sky-400 text-white cursor-not-allowed"
                    : status === "success"
                    ? "bg-emerald-500 text-white"
                    : "bg-sky-500 text-white hover:bg-sky-600 active:bg-sky-700 shadow-sm hover:shadow-md"
                  }
                `}
              >
                {status === "uploading" ? (
                  <>
                    <LoadingSpinner />
                    Subiendo...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircleIcon />
                    Subido
                  </>
                ) : (
                  <>
                    <UploadIcon />
                    Subir a S3
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 rounded-lg px-4 py-3 animate-fade-in">
                  <CheckCircleIcon />
                  <span>{message}</span>
                </div>
              )}

              {status === "error" && (
                <div className="mt-4 flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 animate-fade-in">
                  <AlertCircleIcon />
                  <span>{message}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
