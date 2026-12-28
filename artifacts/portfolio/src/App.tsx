import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import Loader from "@/components/Loader";
import NotFound from "@/pages/not-found";
import Portfolio from "@/pages/Portfolio";
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const ProjectPage = lazy(() => import("@/pages/ProjectPage"));
const AllProjects = lazy(() => import("@/pages/AllProjects"));

const fallback = (
  <main className="min-h-[100dvh] grid place-content-center">
    <Loader />
  </main>
);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route path="/projects">
        <Suspense fallback={fallback}>
          <AllProjects />
        </Suspense>
      </Route>
      <Route path="/projects/:slug">
        <Suspense fallback={fallback}>
          <ProjectPage />
        </Suspense>
      </Route>
      <Route path="/dashboard">
        <Suspense fallback={fallback}>
          <Dashboard />
        </Suspense>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
      <Toaster />
    </PortfolioProvider>
  );
}

export default App;
