import React, { useState } from 'react';


import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./pages/mentorDetails/Dashboard";
import StudentRequests from "./pages/mentorDetails/StudentRequests";
import CreditsCertificates from "./pages/mentorDetails/CreditsCertificates";
import Settings from "./pages/mentorDetails/Settings";
import MentorProfile from "./pages/mentorpage/mentor";
import "./pages/mentorDetails/mentorDetail.css";
import Navbar from './Components/Navbar';

// import ChatPopup from "./Components/ChatPopup"; // Uncomment if needed

export default function App() {

  const [isProfileComplete, setIsProfileComplete] = useState(false);
  // Ensure MentorProfile receives onSave prop only when profile is incomplete
  // Remove duplicate ml-64 and min-h-screen in nested divs for layout consistency
 const handleProfileSave = () => {
    setIsProfileComplete(true);
  };
  return (
    <Router>
      {isProfileComplete ?( 
      <div className="flex">
        <Sidebar />
        <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
          <Navbar /> 

        <div className="flex-1 ml-64 bg-gray-100 min-h-screen p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/requests" element={<StudentRequests />} />
            <Route path="/credits" element={<CreditsCertificates />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<MentorProfile />} />
          </Routes>
        </div>
      </div>
      </div>
      ):(
        <Routes>
        <Route path="/" element={<MentorProfile onSave={handleProfileSave} />}/>
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </Router>
    
  );
}