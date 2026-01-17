import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { User, Phone, Lock, Save, Shield, Eye, EyeOff } from 'lucide-react';

const Profile = () => {
    const { user, login } = useAuth(); // We use login() to update the local user context
    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        // Strict Validation
        if (phone.length !== 10 || !/^\d+$/.test(phone)) {
            setMessage({ type: 'error', text: 'Phone number must be exactly 10 digits.' });
            return;
        }

        if (password) {
            if (password.length < 6) {
                setMessage({ type: 'error', text: 'New password must be at least 6 characters long.' });
                return;
            }
            if (password !== confirmPassword) {
                setMessage({ type: 'error', text: 'Passwords do not match.' });
                return;
            }
        }

        setLoading(true);
        try {
            const { data } = await api.put('/users/profile', {
                name,
                phone,
                password: password || undefined
            });

            // Validate the token to ensure the update handles the expected structure
            // If the backend returns a full user object with token, we can use it.
            // Our backend returns the updated user + existing token, so this is safe.
            login(data);

            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setPassword('');
            setConfirmPassword('');
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Update failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-500">Manage your account settings and preferences.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Summary Card */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
                        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg mb-4">
                            {user?.name.charAt(0)}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 mt-2 capitalize">
                            {user?.role}
                        </span>

                        <div className="w-full border-t border-gray-100 mt-6 pt-6 text-left space-y-3">
                            <div>
                                <label className="text-xs font-semibold text-gray-400 uppercase">Email</label>
                                <p className="text-sm font-medium text-gray-700 truncate">{user?.email}</p>
                            </div>
                            {user?.role === 'student' && (
                                <>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-400 uppercase">Student ID</label>
                                        <p className="text-sm font-medium text-gray-700">{user?.studentId}</p>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-400 uppercase">Course</label>
                                        <p className="text-sm font-medium text-gray-700">{user?.course}</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="md:col-span-2">
                    <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                        <div className="flex items-center mb-6">
                            <Shield className="text-purple-600 mr-2" size={24} />
                            <h2 className="text-xl font-bold text-gray-800">Edit Details</h2>
                        </div>

                        {message && (
                            <div className={`mb-6 p-4 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input
                                        type="tel"
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="Add phone number"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-6 mt-6">
                                <h3 className="text-md font-bold text-gray-800 mb-4 flex items-center">
                                    <Lock size={18} className="mr-2 text-gray-400" />
                                    Change Password
                                </h3>
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
                                                placeholder="Leave blank to keep current"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                            <button
                                                type="button"
                                                className="absolute right-3 top-2 text-gray-400 hover:text-gray-600"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
                                                placeholder="Confirm new password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center px-6 py-3 bg-purple-600 text-white font-medium rounded-lg shadow hover:bg-purple-700 transition transform hover:-translate-y-0.5 disabled:opacity-70"
                                >
                                    <Save size={18} className="mr-2" />
                                    {loading ? 'Saving Changes...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
