import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Filter, User } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

const Reports = () => {
    const [attendanceReport, setAttendanceReport] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterDate, setFilterDate] = useState('');

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const { data } = await api.get('/attendance');
                setAttendanceReport(data);
            } catch (error) {
                console.error("Failed to fetch report", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReport();
    }, []);

    const filteredReport = filterDate
        ? attendanceReport.filter(record => new Date(record.date).toISOString().split('T')[0] === filterDate)
        : attendanceReport;

    // Calculate Stats for Chart
    const presentCount = filteredReport.filter(r => r.status === 'Present').length;
    const absentCount = filteredReport.filter(r => r.status === 'Absent').length;

    const data = [
        { name: 'Present', value: presentCount },
        { name: 'Absent', value: absentCount },
    ];
    const COLORS = ['#10B981', '#EF4444'];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Attendance Analytics</h1>
                    <p className="text-gray-500 mt-1">Detailed insights into class performance</p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center bg-white border rounded-lg px-3 py-2 shadow-sm">
                    <Filter className="w-4 h-4 mr-2 text-gray-400" />
                    <input
                        type="date"
                        className="outline-none text-sm text-gray-600"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center justify-center min-h-[300px]">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 self-start">Overview</h3>
                    {filteredReport.length > 0 ? (
                        <div className="w-full h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p className="text-gray-400">No data found for this period.</p>
                    )}
                </div>

                {/* Table Section */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Student</th>
                                    <th className="px-6 py-4 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Subject</th>
                                    <th className="px-6 py-4 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Date</th>
                                    <th className="px-6 py-4 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {loading ? (
                                    <tr><td colSpan="4" className="px-6 py-10 text-center text-gray-500">Loading records...</td></tr>
                                ) : filteredReport.length === 0 ? (
                                    <tr><td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                                        No attendance records found for this period.<br />
                                        <span className="text-xs">Try selecting a different date or marking some attendance!</span>
                                    </td></tr>
                                ) : (
                                    filteredReport.map((record) => (
                                        <tr key={record._id} className="hover:bg-gray-50 transition-colors group">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                                                        {record.student?.name?.charAt(0) || 'U'}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{record.student?.name || 'Unknown'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {record.subject?.name || <span className="text-gray-400 italic">No Subject</span>}
                                                {record.subject?.code && <span className="ml-2 text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500">{record.subject.code}</span>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(record.date).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${record.status === 'Present'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {record.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
