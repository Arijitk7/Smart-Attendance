import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import StatsCard from './StatsCard';
import { Users, UserCheck, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const TeacherDashboard = () => {
    const [stats, setStats] = useState({
        totalStudents: 0,
        presentToday: 0,
        absentToday: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/users/stats');
                setStats(data);
            } catch (error) {
                console.error("Failed to fetch stats");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { title: 'Total Students', value: stats.totalStudents, icon: Users, color: 'bg-blue-500' },
        { title: 'Present Today', value: stats.presentToday, icon: UserCheck, color: 'bg-green-500' },
        { title: 'Absent Today', value: stats.absentToday, icon: UserCheck, color: 'bg-red-500' },
    ];

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">{getGreeting()}, Professor!</h1>
            <p className="text-gray-500">Here is your campus activity overview for today.</p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {statCards.map((stat) => (
                    <StatsCard key={stat.title} {...stat} />
                ))}
            </div>

            <div className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 border border-indigo-100 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-4 md:mb-0">
                    <div className="p-3 bg-white rounded-full shadow-sm mr-4">
                        <Calendar className="h-8 w-8 text-indigo-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-indigo-900">Start Attendance</h3>
                        <p className="text-indigo-600 mt-1">Ready to mark attendance for today's classes?</p>
                    </div>
                </div>
                <Link
                    to="/attendance/mark"
                    className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow hover:bg-indigo-700 transition transform hover:-translate-y-0.5"
                >
                    Mark Attendance Now
                </Link>
            </div>
        </div>
    );
};

export default TeacherDashboard;
