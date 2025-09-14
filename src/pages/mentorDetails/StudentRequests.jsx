import { useState } from "react";

export default function StudentRequests() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  

  const [requests, setRequests] = useState([
    { id: 1, name: "Arjun Sharma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 2, name: "Riya Verma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 3, name: "Karan Singh", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 4, name: "Arjun Sharma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 5, name: "Riya Verma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 6, name: "Karan Singh", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80"},
    { id: 7, name: "Arjun Sharma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 8, name: "Riya Verma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    { id: 9, name: "Karan Singh", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80" },
    
  ]);

  const handleReject = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
  };

  const handleAccept = (student) => {
    setSelectedStudent(student);
    setIsChatOpen(true);
  };

  return (
    <div className="ml-[-230px] mt-10 p-6">
      <h1 className="text-3xl font-bold mb-6">Student Requests</h1>

      {requests.length === 0 ? (
        <p className="text-gray-500">No pending requests ✅</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {requests.map((student) => (
            <div
              key={student.id}
              className="flex items-center gap-4 bg-white shadow-md rounded-lg p-4 h-[100px]"
            >
              <img
                src={student.avatar}
                alt="student"
                className="w-12 h-12 rounded-full"
              />
              <p className="font-medium">{student.name}</p>
              <div className=" flex gap-2 ml-auto">
                <button
                  className=" bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                  onClick={() => handleAccept(student)}
                >
                  ✅ Accept
                </button>
                <button
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  onClick={() => handleReject(student.id)}
                >
                  ❌ Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Chat Popup */}
      {isChatOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-[500px] h-[600px] flex flex-col">
            <div className="flex justify-between items-center px-4 py-3 border-b">
              <h3 className="font-semibold text-lg">
                Chat with {selectedStudent.name}
              </h3>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✖
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              <div className="bg-gray-200 rounded-lg px-3 py-2 w-fit">
                Hi, I’d like to connect!
              </div>
              <div className="bg-blue-500 text-white rounded-lg px-3 py-2 w-fit ml-auto">
                Sure, let’s start!
              </div>
            </div>

            <div className="p-3 border-t flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 border rounded-lg px-3 py-2 outline-none"
              />
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
