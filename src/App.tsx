/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { WalletProvider } from "./context/WalletContext";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import DashboardLayout from "./components/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard"; 
import Overview from "./pages/dashboard/Overview";
import Events from "./pages/dashboard/Events";
import Settings from "./pages/dashboard/Settings";
import AIScout from "./pages/AIScout";
import SavedOpportunities from "./pages/SavedOpportunities";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <WalletProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes with standard Layout */}
            <Route path="/" element={<Layout><LandingPage /></Layout>} />
            <Route path="/login" element={<Layout><Login /></Layout>} />
            <Route path="/signup" element={<Layout><Signup /></Layout>} />
            
            {/* Semi-Protected Route (Requires Auth, but Onboarding is where we check it) */}
            <Route path="/onboarding" element={<ProtectedRoute requireOnboarding={false}><Layout><Onboarding /></Layout></ProtectedRoute>} />
            
            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><Overview /></DashboardLayout></ProtectedRoute>} />
            
            <Route path="/opportunities" element={<ProtectedRoute><DashboardLayout><Dashboard type="all" /></DashboardLayout></ProtectedRoute>} />
            <Route path="/opportunities/quests" element={<ProtectedRoute><DashboardLayout><Dashboard type="quest" /></DashboardLayout></ProtectedRoute>} />
            <Route path="/opportunities/bounties" element={<ProtectedRoute><DashboardLayout><Dashboard type="bounty" /></DashboardLayout></ProtectedRoute>} />
            <Route path="/opportunities/gigs" element={<ProtectedRoute><DashboardLayout><Dashboard type="gig" /></DashboardLayout></ProtectedRoute>} />
            <Route path="/opportunities/grants" element={<ProtectedRoute><DashboardLayout><Dashboard type="grant" /></DashboardLayout></ProtectedRoute>} />
            
            <Route path="/events" element={<ProtectedRoute><DashboardLayout><Events /></DashboardLayout></ProtectedRoute>} />
            
            <Route path="/scout" element={<ProtectedRoute><DashboardLayout><AIScout /></DashboardLayout></ProtectedRoute>} />
            <Route path="/saved" element={<ProtectedRoute><DashboardLayout><SavedOpportunities /></DashboardLayout></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><DashboardLayout><Profile /></DashboardLayout></ProtectedRoute>} />
            
            <Route path="/settings" element={<ProtectedRoute><DashboardLayout><Settings /></DashboardLayout></ProtectedRoute>} />
          </Routes>
        </Router>
      </AuthProvider>
    </WalletProvider>
  );
}
