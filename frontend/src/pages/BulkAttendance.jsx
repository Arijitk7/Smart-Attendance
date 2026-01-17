import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { BookOpen, Calendar, CheckSquare, Save, Users } from 'lucide-react';

const BulkAttendance = () => {
    const [students, setStudents] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceData, setAttendanceData] = useState({}); // { studentId: 'Present' | 'Absent' }
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [studentsRes, subjectsRes] = await Promise.all([
                    api.get('/users/students'),
                    api.get('/subjects')
                ]);
                setStudents(studentsRes.data);
                setSubjects(subjectsRes.data);
                if (subjectsRes.data.length > 0) setSelectedSubject(subjectsRes.data[0]._id);

                // Initialize all as Present by default
                const initialData = {};
                studentsRes.data.forEach(s => {
                    initialData[s._id] = 'Present';
                });
                setAttendanceData(initialData);

            } catch (error) {
                console.error("Failed to fetch data");
            }
        };
        fetchData();
    }, []);

    const handleStatusChange = (studentId) => {
        setAttendanceData(prev => ({
            ...prev,
            [studentId]: prev[studentId] === 'Present' ? 'Absent' : 'Present'
        }));
    };

    const markAll = (status) => {
        const newData = {};
        students.forEach(s => newData[s._id] = status);
        setAttendanceData(newData);
    };

    const handleSubmit = async () => {
        setLoading(true);
        setMessage('');

        const payload = Object.entries(attendanceData).map(([studentId, status]) => ({
            studentId,
            status
        }));

        try {
            await api.post('/attendance/bulk', {
                attendanceData: payload,
                subjectId: selectedSubject,
                date
            });
            setMessage({ type: 'success', text: 'Class attendance saved successfully!' });
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to save attendance.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Bulk Attendance</h1>
                    <p className="text-gray-500">Mark attendance for the entire class at once.</p>
                </div>
                <div className="flex space-x-3">
                    <button onClick={() => markAll('Present')} className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 font-medium text-sm">
                        Mark All Present
                    </button>
                    <button onClick={() => markAll('Absent')} className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium text-sm">
                        Mark All Absent
                    </button>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Subject</label>
                    <div className="relative">
                        <BookOpen className="absolute left-3 top-3 text-gray-400" size={18} />
                        <select
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                            value={selectedSubject}
                            onChange={e => setSelectedSubject(e.target.value)}
                        >
                            {subjects.map(sub => (
                                <option key={sub._id} value={sub._id}>{sub.name} ({sub.code})</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input
                            type="date"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {message && (
                <div className={`p-4 rounded-lg text-center font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message.text}
                </div>
            )}

            {/* Student Grid */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Student ID</th>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase">Student Name</th>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-center text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {students.map((student) => (
                                <tr key={student._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">
                                        {student.studentId || 'N/A'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold mr-3 text-xs">
                                                {student.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">{student.name}</div>
                                                <div className="text-xs text-gray-500">{student.course || 'No Course'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <button
                                            onClick={() => handleStatusChange(student._id)}
                                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${attendanceData[student._id] === 'Present' ? 'bg-green-500' : 'bg-red-500'}`}
                                        >
                                            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${attendanceData[student._id] === 'Present' ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                        <span className={`ml-3 text-sm font-medium ${attendanceData[student._id] === 'Present' ? 'text-green-600' : 'text-red-600'}`}>
                                            {attendanceData[student._id]}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                                        No students found. Register some students first!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center px-8 py-3 bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-700 transition transform hover:-translate-y-0.5 disabled:opacity-50"
                >
                    <Save className="mr-2" size={20} />
                    {loading ? 'Saving...' : 'Save Class Attendance'}
                </button>
            </div>
        </div>
    );
};

export default BulkAttendance;
