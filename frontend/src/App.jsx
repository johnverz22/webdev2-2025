import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import { useState, useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Cars from "./pages/Cars";
import Owners from "./pages/Owners";

// Title configuration
const pageTitles = {
  '/': 'Dashboard - Car Listings App',
  '/cars': 'Cars - Car Listings App',
  '/owners': 'Owners - Car Listings App',
};

// Wrapper component to update title
const TitleUpdater = () => {
  const location = useLocation();

  useEffect(() => {
    const title = pageTitles[location.pathname] || 'Car Management System';
    document.title = title;
  }, [location]);

  return null;
};


const App = () => {
  const [sidebarToggle, setSidebarToggle] = useState(true);

  function toggleSidebar() {
    setSidebarToggle(!sidebarToggle)
  }

  return (
    <>
      <TitleUpdater />  { /*For dynamic title} */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={(
          <ProtectedRoute>
            <div className="flex h-screen bg-gray-100 overflow-hidden">
              <Sidebar isOpen={sidebarToggle} />
              <div className="flex-1 flex flex-col">
                <Header onSidebarToggle={toggleSidebar} />
                <main className="flex-1 bg-slate-200 overflow-y-auto p-4">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/cars" element={<Cars />} />
                    <Route path="/owners" element={<Owners />} />
                  </Routes>
                </main>
              </div>
            </div>
          </ProtectedRoute>)
        } />
      </Routes>
    </>)
}

export default App