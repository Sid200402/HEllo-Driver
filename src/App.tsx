import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import { useAuth } from "./hooks/useAuth";
import { GlobalParametersProvider } from "./components/GlobalParametersProvider";
import Index from "./pages/Index";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import LiveDashboard from "./pages/LiveDashboard";
import Users from "./pages/Users";
import Drivers from "./pages/Drivers";
import Rides from "./pages/Rides";
import Support from "./pages/Support";
import Commission from "./pages/Commission";
import Tax from "./pages/Tax";
import Staff from "./pages/Staff";
import Locations from "./pages/Locations";
import Services from "./pages/Services";
import MasterData from "./pages/MasterData";
import Notifications from "./pages/Notifications";
import Wallet from "./pages/Wallet";
import SystemSettings from "./pages/SystemSettings";
import FAQ from "./pages/FAQ";
import About from "./pages/About";
import RideTracking from "./pages/RideTracking";
import PaymentGateway from "./pages/PaymentGateway";
import Documents from "./pages/Documents";
import SurgePricing from "./pages/SurgePricing";
import PromoCodes from "./pages/PromoCodes";
import DriverApplications from "./pages/DriverApplications";
import ZoneManagement from "./pages/ZoneManagement";
import Banners from "./pages/Banners";
import NewWallet from "./pages/NewWallet";
import Profile from "./pages/Profile";
import ApiTest from "./pages/ApiTest";
import TokenCheck from "./pages/TokenCheck";
import TimeZone from "./pages/TimeZone";
import UserDetail from "./pages/UserDetail";
import DriverDetail from "./pages/DriverDetail";
import ApplicationDetail from "./pages/ApplicationDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? (
    <GlobalParametersProvider>
      {children}
    </GlobalParametersProvider>
  ) : (
    <Navigate to="/" replace />
  );
};

const App = () => (
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard/live" element={<ProtectedRoute><LiveDashboard /></ProtectedRoute>} />
          <Route path="/dashboard/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
          <Route path="/dashboard/users/:id" element={<ProtectedRoute><UserDetail /></ProtectedRoute>} />
          <Route path="/dashboard/drivers" element={<ProtectedRoute><Drivers /></ProtectedRoute>} />
          <Route path="/dashboard/drivers/:id" element={<ProtectedRoute><DriverDetail /></ProtectedRoute>} />
          <Route path="/dashboard/applications/:id" element={<ProtectedRoute><ApplicationDetail /></ProtectedRoute>} />
          <Route path="/dashboard/rides" element={<ProtectedRoute><Rides /></ProtectedRoute>} />
          <Route path="/dashboard/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
          <Route path="/dashboard/commission" element={<ProtectedRoute><Commission /></ProtectedRoute>} />
          <Route path="/dashboard/tax" element={<ProtectedRoute><Tax /></ProtectedRoute>} />
          <Route path="/dashboard/staff" element={<ProtectedRoute><Staff /></ProtectedRoute>} />
          <Route path="/dashboard/locations" element={<ProtectedRoute><Locations /></ProtectedRoute>} />
          <Route path="/dashboard/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
          <Route path="/dashboard/master-data" element={<ProtectedRoute><MasterData /></ProtectedRoute>} />
          <Route path="/dashboard/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
          <Route path="/dashboard/wallet" element={<ProtectedRoute><NewWallet /></ProtectedRoute>} />
          <Route path="/dashboard/system" element={<ProtectedRoute><SystemSettings /></ProtectedRoute>} />
          <Route path="/dashboard/faq" element={<ProtectedRoute><FAQ /></ProtectedRoute>} />
          <Route path="/dashboard/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
          <Route path="/dashboard/tracking" element={<ProtectedRoute><RideTracking /></ProtectedRoute>} />
          <Route path="/dashboard/zones" element={<ProtectedRoute><ZoneManagement /></ProtectedRoute>} />
          <Route path="/dashboard/payments" element={<ProtectedRoute><PaymentGateway /></ProtectedRoute>} />
          <Route path="/dashboard/documents" element={<ProtectedRoute><Documents /></ProtectedRoute>} />
          <Route path="/dashboard/surge-pricing" element={<ProtectedRoute><SurgePricing /></ProtectedRoute>} />

          <Route path="/dashboard/driver-applications" element={<ProtectedRoute><DriverApplications /></ProtectedRoute>} />
          <Route path="/dashboard/banners" element={<ProtectedRoute><Banners /></ProtectedRoute>} />
          <Route path="/dashboard/timezone" element={<ProtectedRoute><TimeZone /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/api-test" element={<ApiTest />} />
          <Route path="/token-check" element={<TokenCheck />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </Provider>
);

export default App;
