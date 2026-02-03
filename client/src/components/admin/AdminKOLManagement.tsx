import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Upload, X, Check } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

interface UploadProgress {
  fileName: string;
  status: "pending" | "uploading" | "success" | "error";
  progress: number;
  error?: string;
}

export default function AdminKOLManagement() {
  const { data: kols, isLoading, refetch } = trpc.kol.listActive.useQuery();
  const [selectedKOL, setSelectedKOL] = useState<any>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Batch upload state
  const [batchFiles, setBatchFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isBatchUploading, setIsBatchUploading] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
    }
  };

  const handleUploadAvatar = async () => {
    if (!avatarFile || !selectedKOL) {
      toast.error("Please select a file and KOL");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", avatarFile);
      formData.append("kolId", selectedKOL.id);

      const response = await fetch("/api/upload-avatar", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      toast.success("Avatar uploaded successfully");
      setAvatarFile(null);
      refetch();
    } catch (error) {
      toast.error("Failed to upload avatar");
    } finally {
      setUploading(false);
    }
  };

  const handleBatchFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setBatchFiles(files);
    
    // Initialize progress tracking
    const progress = files.map(file => ({
      fileName: file.name,
      status: "pending" as const,
      progress: 0,
    }));
    setUploadProgress(progress);
  };

  const handleBatchUpload = async () => {
    if (batchFiles.length === 0) {
      toast.error("Please select files to upload");
      return;
    }

    setIsBatchUploading(true);
    const newProgress = [...uploadProgress];

    for (let i = 0; i < batchFiles.length; i++) {
      const file = batchFiles[i];
      newProgress[i].status = "uploading";
      setUploadProgress([...newProgress]);

      try {
        const formData = new FormData();
        formData.append("file", file);
        // Use filename as KOL name for batch upload
        const kolName = file.name.split(".")[0];
        formData.append("kolName", kolName);

        const response = await fetch("/api/upload-avatar-batch", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Upload failed");
        }

        newProgress[i].status = "success";
        newProgress[i].progress = 100;
      } catch (error) {
        newProgress[i].status = "error";
        newProgress[i].error = error instanceof Error ? error.message : "Unknown error";
      }

      setUploadProgress([...newProgress]);
    }

    setIsBatchUploading(false);
    
    const successCount = newProgress.filter(p => p.status === "success").length;
    const errorCount = newProgress.filter(p => p.status === "error").length;

    if (successCount > 0) {
      toast.success(`${successCount} file(s) uploaded successfully`);
      refetch();
    }
    if (errorCount > 0) {
      toast.error(`${errorCount} file(s) failed to upload`);
    }

    // Reset after 3 seconds
    setTimeout(() => {
      setBatchFiles([]);
      setUploadProgress([]);
    }, 3000);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-pink-500" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h2 className="text-xl font-semibold text-white mb-4">Active KOLs</h2>
        <div className="space-y-3">
          {!kols || kols.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="py-12 text-center">
                <p className="text-slate-400">No active KOLs</p>
              </CardContent>
            </Card>
          ) : (
            kols.map((kol) => (
              <Card
                key={kol.id}
                className={`cursor-pointer transition-colors bg-slate-800 border-slate-700 ${
                  selectedKOL?.id === kol.id ? "border-pink-500 bg-slate-700" : "hover:border-slate-600"
                }`}
                onClick={() => setSelectedKOL(kol)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {kol.avatarUrl && (
                      <img
                        src={kol.avatarUrl}
                        alt={kol.name}
                        className="w-12 h-12 rounded-full object-cover border border-pink-500"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-white">{kol.name}</p>
                      <p className="text-sm text-slate-400">{kol.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Followers</p>
                      <p className="font-semibold text-white">{kol.followers?.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      <div className="space-y-6">
        {/* Single Upload */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Avatar Management</h2>
          {selectedKOL ? (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-base text-white">{selectedKOL.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedKOL.avatarUrl && (
                  <div>
                    <p className="text-sm text-slate-400 mb-2">Current Avatar</p>
                    <img
                      src={selectedKOL.avatarUrl}
                      alt={selectedKOL.name}
                      className="w-full rounded-lg object-cover border border-slate-600"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Upload New Avatar
                  </label>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    disabled={uploading}
                    className="bg-slate-700 border-slate-600 text-slate-300"
                  />
                </div>

                {avatarFile && (
                  <div className="p-3 bg-slate-700 rounded border border-slate-600">
                    <p className="text-sm text-slate-200">{avatarFile.name}</p>
                  </div>
                )}

                <Button
                  onClick={handleUploadAvatar}
                  disabled={!avatarFile || uploading}
                  className="w-full gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Upload Avatar
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="py-12 text-center">
                <p className="text-slate-400">Select a KOL to manage avatar</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Batch Upload */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Batch Upload</h2>
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="space-y-4 pt-6">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Select Multiple Images
                </label>
                <Input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleBatchFileSelect}
                  disabled={isBatchUploading}
                  className="bg-slate-700 border-slate-600 text-slate-300"
                />
              </div>

              {batchFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-slate-300">
                    {batchFiles.length} file(s) selected
                  </p>
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {batchFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="text-xs text-slate-400 p-2 bg-slate-700 rounded flex items-center justify-between"
                      >
                        <span className="truncate">{file.name}</span>
                        <span className="text-slate-500">
                          {(file.size / 1024 / 1024).toFixed(2)}MB
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {uploadProgress.length > 0 && (
                <div className="space-y-2 border-t border-slate-700 pt-4">
                  <p className="text-sm text-slate-300 font-medium">Upload Progress</p>
                  {uploadProgress.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 truncate">
                          {item.fileName}
                        </span>
                        {item.status === "success" && (
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        )}
                        {item.status === "error" && (
                          <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                        )}
                        {item.status === "uploading" && (
                          <Loader2 className="w-4 h-4 text-blue-500 animate-spin flex-shrink-0" />
                        )}
                      </div>
                      {item.status === "uploading" && (
                        <div className="w-full bg-slate-700 rounded-full h-1">
                          <div
                            className="bg-gradient-to-r from-pink-500 to-purple-600 h-1 rounded-full transition-all"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      )}
                      {item.error && (
                        <p className="text-xs text-red-400">{item.error}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <Button
                onClick={handleBatchUpload}
                disabled={batchFiles.length === 0 || isBatchUploading}
                className="w-full gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
              >
                {isBatchUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Upload {batchFiles.length > 0 ? `(${batchFiles.length})` : ""}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
