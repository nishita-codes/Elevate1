export default function Dashboard() {
  return (
    <div className="ml-[-180px] mt-50 p-6">

      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-lg font-semibold">Students Connected</h2>
          <p className="text-2xl font-bold text-blue-600 mt-2">24</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-lg font-semibold">Good Reviews</h2>
          <p className="text-2xl font-bold text-green-600 mt-2">18</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-lg font-semibold">Bad Reviews</h2>
          <p className="text-2xl font-bold text-red-600 mt-2">6</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-lg font-semibold">Credits Earned</h2>
          <p className="text-2xl font-bold text-yellow-600 mt-2">250</p>
        </div>
      </div>
    </div>
  );
}
