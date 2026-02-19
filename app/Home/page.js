export default function HomePage() {
  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome to Home Dashboard 
        </h1>
      
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-blue-500 text-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-3xl font-bold mt-2">1,245</p>
        </div>

        <div className="bg-green-500 text-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Total Orders</h2>
          <p className="text-3xl font-bold mt-2">856</p>
        </div>

        <div className="bg-purple-500 text-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Revenue</h2>
          <p className="text-3xl font-bold mt-2">₹ 4,56,000</p>
        </div>

        <div className="bg-red-500 text-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Pending Tasks</h2>
          <p className="text-3xl font-bold mt-2">18</p>
        </div>

      </div>

      {/* Recent Activity Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>

        <ul className="space-y-3 text-gray-600">
          <li className="flex justify-between border-b pb-2">
            <span>New user registered</span>
            <span className="text-sm text-gray-400">2 min ago</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span>Order #1024 completed</span>
            <span className="text-sm text-gray-400">10 min ago</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span>Payment received</span>
            <span className="text-sm text-gray-400">30 min ago</span>
          </li>
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Add User
          </button>
          <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
            Create Order
          </button>
          <button className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">
            Generate Report
          </button>
        </div>
      </div>

    </div>
  );
}
