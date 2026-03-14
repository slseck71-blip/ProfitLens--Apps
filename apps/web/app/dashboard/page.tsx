export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome to your ProfitLens Dashboard</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Total Revenue</h3>
            <p className="text-4xl font-bold text-gray-900 mt-2">$0</p>
            <p className="text-gray-500 text-sm mt-2">No data yet</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Total Orders</h3>
            <p className="text-4xl font-bold text-gray-900 mt-2">0</p>
            <p className="text-gray-500 text-sm mt-2">No data yet</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
            <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Active Products</h3>
            <p className="text-4xl font-bold text-gray-900 mt-2">0</p>
            <p className="text-gray-500 text-sm mt-2">No data yet</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
            <p className="text-gray-500">No activity yet. Start by adding products!</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Tips</h2>
            <ul className="space-y-2 text-gray-600">
              <li>✓ Add your products from the Products page</li>
              <li>✓ Track performance in Analytics</li>
              <li>✓ Monitor marketing campaigns</li>
              <li>✓ Get AI-powered insights</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
