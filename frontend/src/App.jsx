
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import SalesAnalytics from "./pages/SalesAnalytics";
import CustomerAnalytics from "./pages/CustomerAnalytics";
import UploadPage from "./pages/Upload";
import AIAnalysis from "./pages/AI_Analysis";
import Reports from "./pages/Reports";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  // Shared analytics received from uploaded datasets
  const [analytics, setAnalytics] = useState(null);

  if (activePage === "sales") {
    return (
      <SalesAnalytics
        activePage={activePage}
        setActivePage={setActivePage}
        analytics={analytics}
      />
    );
  }

  if (activePage === "customers") {
    return (
      <CustomerAnalytics
        activePage={activePage}
        setActivePage={setActivePage}
        analytics={analytics}
      />
    );
  }

  if (activePage === "upload") {
    return (
      <UploadPage
        activePage={activePage}
        setActivePage={setActivePage}
        onAnalyticsReceived={setAnalytics}
      />
    );
  }

  if (activePage === "ai") {
    return (
      <AIAnalysis
        activePage={activePage}
        setActivePage={setActivePage}
        analytics={analytics}
      />
    );
  }

  if (activePage === "reports") {
    return (
      <Reports
        activePage={activePage}
        setActivePage={setActivePage}
        analytics={analytics}
      />
    );
  }

  return (
    <Dashboard
      activePage={activePage}
      setActivePage={setActivePage}
      analytics={analytics}
    />
  );
}

export default App;
