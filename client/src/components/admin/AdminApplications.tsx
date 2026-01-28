import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminApplications() {
  const { data: applications, isLoading, refetch } = trpc.admin.getApplications.useQuery();
  const updateStatusMutation = trpc.admin.updateApplicationStatus.useMutation();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleApprove = async (id: number) => {
    try {
      await updateStatusMutation.mutateAsync({ id, status: "approved" });
      toast.success("Application approved");
      refetch();
    } catch (error) {
      toast.error("Failed to approve application");
    }
  };

  const handleReject = async (id: number) => {
    try {
      await updateStatusMutation.mutateAsync({ id, status: "rejected" });
      toast.success("Application rejected");
      refetch();
    } catch (error) {
      toast.error("Failed to reject application");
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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">KOL Applications</h2>
        <Badge variant="outline">{applications?.length || 0} pending</Badge>
      </div>

      {!applications || applications.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No pending applications</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <Card key={app.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{app.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{app.email}</p>
                  </div>
                  <Badge variant={app.status === "pending" ? "secondary" : "default"}>
                    {app.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Platform</p>
                      <p className="font-medium text-foreground">{app.platform || "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Followers</p>
                      <p className="font-medium text-foreground">{app.followers?.toLocaleString() || "N/A"}</p>
                    </div>
                  </div>

                  {app.bio && (
                    <div>
                      <p className="text-muted-foreground text-sm">Bio</p>
                      <p className="text-foreground">{app.bio}</p>
                    </div>
                  )}

                  {app.formData && (
                    <button
                      onClick={() => setExpandedId(expandedId === app.id ? null : app.id)}
                      className="text-sm text-primary hover:underline"
                    >
                      {expandedId === app.id ? "Hide" : "Show"} additional data
                    </button>
                  )}

                  {expandedId === app.id && app.formData && (
                    <div className="bg-muted p-3 rounded text-sm">
                      <pre className="whitespace-pre-wrap break-words text-foreground">
                        {JSON.stringify(JSON.parse(app.formData), null, 2)}
                      </pre>
                    </div>
                  )}

                  {app.status === "pending" && (
                    <div className="flex gap-2 pt-3">
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleApprove(app.id)}
                        disabled={updateStatusMutation.isPending}
                        className="gap-2"
                      >
                        <Check className="w-4 h-4" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleReject(app.id)}
                        disabled={updateStatusMutation.isPending}
                        className="gap-2"
                      >
                        <X className="w-4 h-4" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
