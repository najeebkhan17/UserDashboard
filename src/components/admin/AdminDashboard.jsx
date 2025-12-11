import { useState, useEffect } from 'react';
import { collection, query, getDocs, deleteDoc, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { Users, LogOut, Shield, User } from 'lucide-react';
import StatsCard from './StatsCard';
import UserTable from './UserTable';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const fetchAllUsers = async () => {
    try {
      const usersQuery = query(collection(db, 'users'));
      const querySnapshot = await getDocs(usersQuery);
      const users = [];
      
      querySnapshot.forEach((doc) => {
        users.push({ id: doc.id, ...doc.data() });
      });
      setAllUsers(users);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteDoc(doc(db, 'users', userId));
        fetchAllUsers();
      } catch (err) {
        console.error('Error deleting user:', err);
      }
    }
  };

  const toggleUserRole = async (userId, currentRole) => {
    try {
      const newRole = currentRole === 'admin' ? 'user' : 'admin';
      await updateDoc(doc(db, 'users', userId), { role: newRole });
      fetchAllUsers();
    } catch (err) {
      console.error('Error updating role:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="w-8 h-8 text-indigo-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Users"
            value={allUsers.length}
            icon={Users}
            bgColor="bg-blue-100 text-blue-600"
          />
          <StatsCard
            title="Admins"
            value={allUsers.filter(u => u.role === 'admin').length}
            icon={Shield}
            bgColor="bg-purple-100 text-purple-600"
          />
          <StatsCard
            title="Regular Users"
            value={allUsers.filter(u => u.role === 'user').length}
            icon={User}
            bgColor="bg-green-100 text-green-600"
          />
        </div>

        <UserTable
          users={allUsers}
          currentUserId={user.uid}
          onToggleRole={toggleUserRole}
          onDelete={deleteUser}
        />
      </div>
    </div>
  );
}