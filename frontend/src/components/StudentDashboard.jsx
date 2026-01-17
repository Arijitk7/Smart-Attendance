import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { User, Book, Hash, Calendar } from 'lucide-react';

const StudentDashboard = () => {
    const [attendance, setAttendance] = useState([]);
    // In a real app, user details would come from AuthContext or a separate profile fetch
    // For now, we assume the backend populates student details in the attendance records or we can fetch profile
    // But since AuthContext has user info, we can use that too.
    const user = JSON.parse(localStorage.getItem('userInfo'));

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const { data } = await api.get('/attendance/my');
                setAttendance(data);
            } catch (error) {
                console.error('Error fetching attendance:', error);
            }
        };

        fetchAttendance();
    }, []);

    return (
        <div className="space-y-8">
            {/* ID Card Style Profile */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-1 shadow-xl">
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 sm:p-10 text-white flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <div className="h-24 w-24 rounded-full bg-white text-indigo-600 flex items-center justify-center text-4xl font-bold shadow-lg border-4 border-white/20">
                        {user?.name.charAt(0)}
                    </div>
                    <div className="text-center sm:text-left space-y-2">
                        <div className="text-indigo-100 font-medium text-sm mb-1">{getGreeting()},</div>
                        <h1 className="text-3xl font-bold">{user?.name}</h1>
                        <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-indigo-100 text-sm font-medium">
                            <span className="flex items-center bg-white/20 px-3 py-1 rounded-full"><Hash size={14} className="mr-2" /> {user?.studentId || 'ID: N/A'}</span>
                            <span className="flex items-center bg-white/20 px-3 py-1 rounded-full"><Book size={14} className="mr-2" /> {user?.course || 'Course: N/A'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold text-gray-800">Attendance History</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Subject</th>
                                <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {attendance.map((record) => (
                                <tr key={record._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {record.subject?.name || 'General'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(record.date).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${record.status === 'Present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {record.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {attendance.length === 0 && (
                                <tr>
                                    <td colSpan="3" className="px-6 py-8 text-center text-gray-500">No attendance records found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
