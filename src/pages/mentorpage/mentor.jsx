import { useState } from "react";

export default function MentorProfile({ onSave }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [colleges, setColleges] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [collegeName, setCollegeName] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [collegePicture, setCollegePicture] = useState(null);

  const addCollege = () => {
    // Validation: College Name, College ID and Picture required
    if (!collegeName || !collegeId || !collegePicture) {
      alert("Please provide College Name, College ID, and Picture");
      return;
    }

    const pictureURL = URL.createObjectURL(collegePicture);

    setColleges([
      ...colleges,
      { id: collegeId, name: collegeName, picture: pictureURL },
    ]);

    setCollegeName("");
    setCollegeId("");
    setCollegePicture(null);
    setIsModalOpen(false);
  };

  const deleteCollege = (id) => {
    setColleges(colleges.filter((c) => c.id !== id));
  };

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      name,
      email,
      colleges,
    });
    alert("Profile submitted! Check console for details.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-white via-gray-400 to-green-200 justify-center items-start p-10">
      <div className="max-w-md mx-auto p-6 bg-white shadow rounded mt-10">
        <h2 className="text-xl font-bold mb-4">Welcome, Mentor!</h2>
        <p className="mb-4 text-gray-600">
          Please complete your profile to start adding suggestions for students.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Jane Doe"
              className="w-full border px-3 py-2 rounded mt-1"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700">Your Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., jane.doe@example.com"
              className="w-full border px-3 py-2 rounded mt-1"
              required
            />
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center">
              <label className="text-gray-700 font-medium">Colleges</label>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="text-blue-500 font-bold text-lg"
              >
                +
              </button>
            </div>
            {colleges.length > 0 && (
              <ul className="mt-2">
                {colleges.map((c) => (
                  <li
                    key={c.id}
                    className="flex justify-between items-center border p-2 mt-2 rounded"
                  >
                    <div className="flex items-center gap-3">
                      {c.picture && (
                        <img
                          src={c.picture}
                          alt={c.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <div>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-gray-500 text-sm">ID: {c.id}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCollege(c.id)}
                      className="text-red-500 font-bold"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded mb-2"
            onClick={onSave}
          >
            Save Profile
          </button>
        </form>

        <button className="w-full bg-gray-300 text-gray-700 py-2 rounded">
          Logout
        </button>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
            <div className="bg-white p-6 rounded shadow w-96">
              <h3 className="text-lg font-bold mb-4">Add College</h3>
              <div className="mb-3">
                <label className="block text-gray-700">College Name</label>
                <input
                  type="text"
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  placeholder="e.g., University of Science & Technology"
                  className="w-full border px-3 py-2 rounded mt-1"
                />
              </div>
              <div className="mb-3">
                <label className="block text-gray-700">College ID</label>
                <input
                  type="text"
                  value={collegeId}
                  onChange={(e) => setCollegeId(e.target.value)}
                  placeholder="e.g., 12345"
                  className="w-full border px-3 py-2 rounded mt-1"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">College Picture</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCollegePicture(e.target.files[0])}
                  className="mt-1"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={addCollege}
                  className="px-4 py-2 rounded bg-blue-600 text-white"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
