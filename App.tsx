import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import PivotsPage from "./pages/PivotsPage";
import NotFound from "./pages/NotFound";

// Admin pages are lazy-loaded so the public site bundle stays small
const AdminAuth = lazy(() => import("./pages/admin/AdminAuth"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const UsersPage = lazy(() => import("./pages/admin/UsersPage"));
const ActivityLogPage = lazy(() => import("./pages/admin/ActivityLogPage"));
const ProductsPage = lazy(() => import("./pages/admin/ProductsPage"));
const CustomersPage = lazy(() => import("./pages/admin/CustomersPage"));
const InvoicesPage = lazy(() => import("./pages/admin/InvoicesPage"));
const StockMovementsPage = lazy(() => import("./pages/admin/StockMovementsPage"));

const AdminFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-muted/30">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<AdminFallback />}>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Index />} />
                <Route path="/pivots" element={<PivotsPage />} />

                {/* Admin routes (lazy-loaded) */}
                <Route path="/admin/auth" element={<AdminAuth />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="products" element={<ProductsPage />} />
                  <Route path="stock-movements" element={<StockMovementsPage />} />
                  <Route path="customers" element={<CustomersPage />} />
                  <Route path="sales" element={<InvoicesPage />} />
                  <Route path="users" element={<UsersPage />} />
                  <Route path="activity-log" element={<ActivityLogPage />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
