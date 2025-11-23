import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useInitializeStore } from "@/hooks/useInitializeStore";

// Public Pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Team from "@/pages/team";
import PublicProducts from "@/pages/public-products";
import Halotherapy from "@/pages/halotherapy";
import PMDCPartnership from "@/pages/pmdc-partnership";
import Contact from "@/pages/contact";
import AuthPage from "@/pages/auth";
import CartPage from "@/pages/cart";
import CheckoutPage from "@/pages/checkout";
import HeroDemo from "@/pages/hero-demo";

// Admin Pages
import Dashboard from "@/pages/dashboard";
import Products from "@/pages/products";
import Customers from "@/pages/customers";
import Orders from "@/pages/orders";
import Content from "@/pages/content";
import Settings from "@/pages/settings";

import NotFound from "@/pages/not-found";

function PublicRouter() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/team" component={Team} />
          <Route path="/products" component={PublicProducts} />
          <Route path="/halotherapy" component={Halotherapy} />
          <Route path="/pmdc-partnership" component={PMDCPartnership} />
          <Route path="/contact" component={Contact} />
          <Route path="/hero-slider" component={HeroDemo} />
          <Route path="/auth" component={AuthPage} />
          <Route path="/cart" component={CartPage} />
          <Route path="/checkout" component={CheckoutPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function AdminRouter() {
  return (
    <ProtectedRoute requireAdmin>
      <Switch>
        <Route path="/admin" component={Dashboard} />
        <Route path="/admin/products" component={Products} />
        <Route path="/admin/customers" component={Customers} />
        <Route path="/admin/orders" component={Orders} />
        <Route path="/admin/content" component={Content} />
        <Route path="/admin/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </ProtectedRoute>
  );
}

function App() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");
  
  // Initialize store on app load
  useInitializeStore();

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          {isAdmin ? (
            <SidebarProvider style={sidebarStyle as React.CSSProperties}>
              <div className="flex h-screen w-full">
                <AppSidebar />
                <div className="flex flex-col flex-1 overflow-hidden">
                  <header className="flex items-center justify-between p-4 border-b">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <ThemeToggle />
                  </header>
                  <main className="flex-1 overflow-auto p-6">
                    <AdminRouter />
                  </main>
                </div>
              </div>
            </SidebarProvider>
          ) : (
            <PublicRouter />
          )}
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
