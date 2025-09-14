import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="fixed top-0 left-0 h-full w-64 bg-gray-900 text-white flex flex-col p-6">
      <h2 className="text-2xl font-bold mb-8">Mentor Panel</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/" className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition">🏠 Dashboard</Link>
        <Link to="/requests" className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition">📩 Student Requests</Link>
        <Link to="/credits" className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition">💰 Credits & Certificates</Link>
        <Link to="/settings" className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition">⚙️ Settings</Link>
        <button className="block  px-4 py-3 border border-red-500 text-red-500 rounded-lg bg-transparent hover:bg-red-500/20 transition">🚪 Logout</button>
      </nav>
    </div>
  );
}

// import React from "react";
// import { Link } from "react-router-dom";

// const Sidebar = () => {
//   return (
//     <div className="w-64 h-screen bg-slate-900 text-white p-6">
//       <h2 className="text-2xl font-bold mb-8">Mentor Panel</h2>

//       {/* Dashboard */}
//       <Link
//         to="/dashboard"
//         className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition"
//       >
//         🏠 Dashboard
//       </Link>

//       {/* Student Requests */}
//       <Link
//         to="/student-requests"
//         className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition"
//       >
//         📑 Student Requests
//       </Link>

//       {/* Credits & Certificates */}
//       <Link
//         to="/credits-certificates"
//         className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition"
//       >
//         💰 Credits & Certificates
//       </Link>

//       {/* Settings */}
//       <Link
//         to="/settings"
//         className="block mb-10 px-4 py-3 border border-white rounded-lg bg-transparent hover:bg-white/20 transition"
//       >
//         ⚙️ Settings
//       </Link>

//       {/* Logout */}
//       <Link
//         to="/logout"
//         className="block mt-6 px-4 py-3 border border-red-500 text-red-500 rounded-lg bg-transparent hover:bg-red-500/20 transition"
//       >
//         📴 Logout
//       </Link>
//     </div>
//   );
// };

// export default Sidebar;

