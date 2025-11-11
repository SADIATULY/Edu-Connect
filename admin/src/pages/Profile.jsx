import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiShield } from 'react-icons/fi';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Profile</h1>

            <div className="bg-white rounded-lg shadow-md p-6">
                {/* Profile Header */}
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                    <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                        {user?.name?.[0]?.toUpperCase() || 'A'}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{user?.name || 'Admin User'}</h2>
                        <p className="text-gray-600">{user?.email || 'admin@educonnect.com'}</p>
                        <span className="inline-block mt-2 px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                            {user?.role || 'Administrator'}
                        </span>
                    </div>
                </div>

                {/* Profile Information */}
                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <FiUser className="text-2xl text-primary-600" />
                        <div>
                            <p className="text-sm text-gray-600">Full Name</p>
                            <p className="font-medium text-gray-800">{user?.name || 'Admin User'}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <FiMail className="text-2xl text-primary-600" />
                        <div>
                            <p className="text-sm text-gray-600">Email Address</p>
                            <p className="font-medium text-gray-800">{user?.email || 'admin@educonnect.com'}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <FiShield className="text-2xl text-primary-600" />
                        <div>
                            <p className="text-sm text-gray-600">Role</p>
                            <p className="font-medium text-gray-800">{user?.role || 'Administrator'}</p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex gap-4">
                    <button className="btn btn-primary">Edit Profile</button>
                    <button className="btn btn-outline">Change Password</button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
