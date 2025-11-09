import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import ProductPage from "./pages/Product";
import Analysis from "./pages/Analysis";
import Settings from "./pages/Settings";

function App() {
  // Collapse state is at this level!
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout
              isCollapsed={isSidebarCollapsed}
              setIsCollapsed={setIsSidebarCollapsed}
            />
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="analytics" element={<Analysis />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
