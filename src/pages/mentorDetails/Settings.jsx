export default function Settings() {
  return (
    <div className="ml-10 mt-20 p-6">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-lg font-semibold mb-4">Profile Settings</h2>
        <form className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
