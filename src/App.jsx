import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DocumentServices from "./pages/DocumentServices";
import DocumentRequest from "./pages/DocumentRequest";
import MyRequests from "./pages/MyRequests";
import Announcements from "./pages/Announcements";
import CommunityConcerns from "./pages/CommunityConcerns";
import ConcernSubmission from "./pages/ConcernSubmission";
import ConcernHistory from "./pages/ConcernHistory";
import MyProfile from "./pages/MyProfile";
import HelpCenter from "./pages/HelpCenter";

import ResidentLayout from "./layouts/ResidentLayout";

import ScrollToTop from "./components/ScrollToTop";
import PageTitle from "./components/PageTitle";

import "./App.css";

function App() {
  return (
    <div className="app">

      <ScrollToTop />
      <PageTitle />

      <Routes>

        {/* Public Pages */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        {/* Resident Portal Pages */}

        <Route element={<ResidentLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/services"
            element={<DocumentServices />}
          />

          <Route
            path="/services/request/:documentId"
            element={<DocumentRequest />}
          />

          <Route
            path="/requests"
            element={<MyRequests />}
         />

          <Route
            path="/concerns"
            element={<CommunityConcerns />
            }
          />

          <Route
            path="/concerns/submit"
            element={<ConcernSubmission />}
          />

          <Route
            path="/concerns/history"
            element={<ConcernHistory />}
          />

          <Route
            path="/announcements"
            element={<Announcements />}
          />

          <Route
  path="/profile"
  element={<MyProfile />}
/>

          <Route
  path="/help"
  element={<HelpCenter />}
/>

        </Route>

      </Routes>

    </div>
  );
}

export default App;