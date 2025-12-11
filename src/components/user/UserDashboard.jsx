import { useAuth } from '../../context/AuthContext';
import { Users, LogOut, User, BarChart3 } from 'lucide-react';


export default function UserDashboard() {
  const { user, userRole, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <User className="w-8 h-8 text-indigo-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-800">User Dashboard</h1>
            </div>
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center">
            <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
              <User className="w-12 h-12 text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Your Dashboard</h2>
            <p className="text-gray-600 mb-6">{user.email}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                <BarChart3 className="w-10 h-10 text-blue-600 mb-3" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Your Activity</h3>
                <p className="text-gray-600">Track your progress and activity here</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                <Users className="w-10 h-10 text-purple-600 mb-3" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Profile</h3>
                <p className="text-gray-600">Manage your account settings</p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Account Information</h3>
              <div className="text-left space-y-2">
                <p className="text-gray-600"><span className="font-medium">Email:</span> {user.email}</p>
                <p className="text-gray-600"><span className="font-medium">Role:</span> {userRole}</p>
                <p className="text-gray-600"><span className="font-medium">Status:</span> <span className="text-green-600 font-medium">Active</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}