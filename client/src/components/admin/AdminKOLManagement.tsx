import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

export default function AdminKOLManagement() {
  const { data: kols, isLoading, refetch } = trpc.kol.listActive.useQuery();
  const [selectedKOL, setSelectedKOL] = useState<any>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h2 className="text-xl font-semibold text-foreground mb-4">Active KOLs</h2>
        <div className="space-y-3">
          {!kols || kols.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No active KOLs</p>
              </CardContent>
            </Card>
          ) : (
            kols.map((kol) => (
              <Card
                key={kol.id}
                className={`cursor-pointer transition-colors ${
                  selectedKOL?.id === kol.id ? "border-primary bg-primary/5" : ""
                }`}
                onClick={() => setSelectedKOL(kol)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {kol.avatarUrl && (
                      <img
                        src={kol.avatarUrl}
                        alt={kol.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{kol.name}</p>
                      <p className="text-sm text-muted-foreground">{kol.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Followers</p>
                      <p className="font-semibold text-foreground">{kol.followers?.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Avatar Management</h2>
        {selectedKOL ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{selectedKOL.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedKOL.avatarUrl && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Avatar</p>
                  <img
                    src={selectedKOL.avatarUrl}
                    alt={selectedKOL.name}
                    className="w-full rounded-lg object-cover"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Upload New Avatar
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  disabled={uploading}
                />
              </div>

              {avatarFile && (
                <div className="p-3 bg-muted rounded">
                  <p className="text-sm text-foreground">{avatarFile.name}</p>
                </div>
              )}

              <Button
                onClick={handleUploadAvatar}
                disabled={!avatarFile || uploading}
                className="w-full gap-2"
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
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Select a KOL to manage avatar</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
