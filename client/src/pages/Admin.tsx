import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import AdminApplications from "@/components/admin/AdminApplications";
import AdminKOLManagement from "@/components/admin/AdminKOLManagement";
import AdminAnalytics from "@/components/admin/AdminAnalytics";
import { AlertCircle, LogOut } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Admin() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  // Check admin session
  const sessionQuery = trpc.adminAuth.checkSession.useQuery();
  const logoutMutation = trpc.adminAuth.logout.useMutation();

  useEffect(() => {
    if (sessionQuery.data !== undefined) {
      setIsLoading(false);
      if (!sessionQuery.data.isLoggedIn) {
        // Not logged in, redirect to login page
        setLocation("/admin-login");
      }
    }
  }, [sessionQuery.data, setLocation]);

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      setLocation("/admin-login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isLoading || sessionQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading...</p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!sessionQuery.data?.isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="max-w-md w-full px-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
            <p className="text-slate-400 mb-6">
              You need to log in to access the admin dashboard.
            </p>
            <Button
              onClick={() => setLocation("/admin-login")}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
            >
              Go to Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Logged in - show admin dashboard
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-sm text-slate-400">Manage KOL applications, avatars, and analytics</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="applications" className="w-full">
          <TabsList className="bg-slate-800 border border-slate-700">
            <TabsTrigger value="applications" className="data-[state=active]:bg-slate-700">
              Applications
            </TabsTrigger>
            <TabsTrigger value="kols" className="data-[state=active]:bg-slate-700">
              KOL Management
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="applications" className="mt-6">
            <AdminApplications />
          </TabsContent>

          <TabsContent value="kols" className="mt-6">
            <AdminKOLManagement />
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <AdminAnalytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
