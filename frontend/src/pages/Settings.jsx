import { useState, useEffect } from 'react';
import { User, Shield, Bell, Database } from 'lucide-react';
import API from '../utils/axios';
import toast from 'react-hot-toast';

function Settings() {

    const [profile, setProfile] = useState({
        name: '',
        email: ''
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: ''
    });

    const [loading, setLoading] = useState(false);

    // Get Admin Profile
    const fetchProfile = async () => {
        try {
            const response = await API.get('/admin/profile');

            setProfile({
                name: response.data.admin.name,
                email: response.data.admin.email
            });

        } catch (error) {
            console.log('Profile Error:', error);
            toast.error('Failed to load admin profile');
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // Update Profile
    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await API.put(
                '/admin/profile',
                profile
            );

            toast.success(response.data.message);

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Failed to update profile'
            );
        } finally {
            setLoading(false);
        }
    };

    // Handle Profile Changes
    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle Password Changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Change Password
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await API.put(
                '/admin/change-password',
                passwordData
            );

            toast.success(response.data.message);

            setPasswordData({
                currentPassword: '',
                newPassword: ''
            });

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Failed to change password'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            {/* Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#F0EDEB]">
                    Settings
                </h1>

                <p className="text-[#B49DA4] mt-2">
                    Manage your account and system preferences
                </p>
            </div>

            {/* Admin Profile */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6 mb-6">

                <div className="flex items-center gap-3 mb-6">
                    <User className="text-[#AB4D1F]" size={22} />

                    <h2 className="text-lg font-semibold text-[#F0EDEB]">
                        Admin Profile
                    </h2>
                </div>

                <form onSubmit={handleProfileSubmit}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm text-[#B49DA4] mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleProfileChange}
                                required
                                className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg p-3 text-white outline-none focus:border-[#AB4D1F]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-[#B49DA4] mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleProfileChange}
                                required
                                className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg p-3 text-white outline-none focus:border-[#AB4D1F]"
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-5 px-5 py-2.5 bg-[#AB4D1F] hover:bg-[#8E3D18] text-white rounded-lg disabled:opacity-50"
                    >
                        Save Profile
                    </button>

                </form>
            </div>

            {/* Account Security */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6 mb-6">

                <div className="flex items-center gap-3 mb-6">
                    <Shield className="text-[#AB4D1F]" size={22} />

                    <h2 className="text-lg font-semibold text-[#F0EDEB]">
                        Account Security
                    </h2>
                </div>

                <form onSubmit={handlePasswordSubmit}>

                    <div className="space-y-5">

                        <div>
                            <label className="block text-sm text-[#B49DA4] mb-2">
                                Current Password
                            </label>

                            <input
                                type="password"
                                name="currentPassword"
                                value={passwordData.currentPassword}
                                onChange={handlePasswordChange}
                                placeholder="Enter current password"
                                required
                                className="w-full md:w-1/2 bg-[#090505] border border-[#605154]/50 rounded-lg p-3 text-white outline-none focus:border-[#AB4D1F]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-[#B49DA4] mb-2">
                                New Password
                            </label>

                            <input
                                type="password"
                                name="newPassword"
                                value={passwordData.newPassword}
                                onChange={handlePasswordChange}
                                placeholder="Enter new password"
                                required
                                minLength={8}
                                className="w-full md:w-1/2 bg-[#090505] border border-[#605154]/50 rounded-lg p-3 text-white outline-none focus:border-[#AB4D1F]"
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-5 px-5 py-2.5 bg-[#AB4D1F] hover:bg-[#8E3D18] text-white rounded-lg disabled:opacity-50"
                    >
                        Change Password
                    </button>

                </form>
            </div>

            {/* Notifications */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6 mb-6">

                <div className="flex items-center gap-3 mb-4">
                    <Bell className="text-[#AB4D1F]" size={22} />

                    <h2 className="text-lg font-semibold text-[#F0EDEB]">
                        Notifications
                    </h2>
                </div>

                <p className="text-sm text-[#B49DA4]">
                    Manage your system notification preferences.
                </p>
            </div>

            {/* System Information */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6">

                <div className="flex items-center gap-3 mb-4">
                    <Database className="text-[#AB4D1F]" size={22} />

                    <h2 className="text-lg font-semibold text-[#F0EDEB]">
                        System Information
                    </h2>
                </div>

                <div className="space-y-3 text-sm">

                    <p className="text-[#B49DA4]">
                        Application: <span className="text-[#F0EDEB]">Student Management System</span>
                    </p>

                    <p className="text-[#B49DA4]">
                        Version: <span className="text-[#F0EDEB]">1.0.0</span>
                    </p>

                    <p className="text-[#B49DA4]">
                        Database: <span className="text-[#F0EDEB]">MySQL</span>
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Settings;