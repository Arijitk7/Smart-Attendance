import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { UserCheck, Calendar, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';

const MarkAttendance = () => {
    const [students, setStudents] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [status, setStatus] = useState('Present');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default today
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [studentsRes, subjectsRes] = await Promise.all([
                    api.get('/users/students'),
                    api.get('/subjects')
                ]);
                setStudents(studentsRes.data);
                setSubjects(subjectsRes.data);
                if (studentsRes.data.length > 0) setSelectedStudent(studentsRes.data[0]._id);
                if (subjectsRes.data.length > 0) setSelectedSubject(subjectsRes.data[0]._id);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            await api.post('/attendance', {
                studentId: selectedStudent,
                subjectId: selectedSubject,
                date,
                status
            });
            setMessage({ type: 'success', text: 'Attendance updated successfully!' }); // Generic update message
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to mark attendance.' });
        } finally {
            setLoading(false);
        }
    };

    if (subjects.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-700">No Subjects Found</h2>
                <p className="text-gray-500 mb-4">You need to create subjects before marking attendance.</p>
                <a href="/subjects" className="text-purple-600 font-semibold hover:underline">Go to Manage Subjects</a>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
                <h1 className="text-3xl font-bold text-gray-900">Mark Attendance</h1>
                <p className="text-gray-500 mt-1">Select logic to mark or update student attendance.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden md:col-span-1 border border-gray-100">
                <div className="p-6 space-y-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Date Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                            <input
                                type="date"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                            />
                        </div>

                        {/* Subject Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                            <div className="relative">
                                <BookOpen className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                <select
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition appearance-none bg-white"
                                    value={selectedSubject}
                                    onChange={(e) => setSelectedSubject(e.target.value)}
                                >
                                    {subjects.map(sub => (
                                        <option key={sub._id} value={sub._id}>
                                            {sub.name} ({sub.code})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Student Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Student</label>
                            <div className="relative">
                                <UserCheck className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                <select
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition appearance-none bg-white"
                                    value={selectedStudent}
                                    onChange={(e) => setSelectedStudent(e.target.value)}
                                >
                                    {students.map(std => (
                                        <option key={std._id} value={std._id}>
                                            {std.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setStatus('Present')}
                                    className={`py-3 px-4 rounded-lg border text-sm font-medium flex items-center justify-center transition-all ${status === 'Present'
                                            ? 'bg-green-50 border-green-500 text-green-700 ring-1 ring-green-500'
                                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <CheckCircle className={`mr-2 h-5 w-5 ${status === 'Present' ? 'text-green-500' : 'text-gray-400'}`} />
                                    Present
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStatus('Absent')}
                                    className={`py-3 px-4 rounded-lg border text-sm font-medium flex items-center justify-center transition-all ${status === 'Absent'
                                            ? 'bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500'
                                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <AlertCircle className={`mr-2 h-5 w-5 ${status === 'Absent' ? 'text-red-500' : 'text-gray-400'}`} />
                                    Absent
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:outline-none transform hover:-translate-y-0.5 transition-all"
                        >
                            {loading ? 'Processing...' : 'Save Attendance'}
                        </button>
                    </form>
                </div>
            </div>

            {/* INFO CARD OR PREVIEW COULD GO HERE */}
            <div className="flex flex-col justify-center items-center text-center p-8 bg-purple-50 rounded-xl border-2 border-dashed border-purple-200">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                    <AlertCircle size={32} className="text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-purple-900">Pro Tip</h3>
                <p className="text-purple-700 mt-2 max-w-xs">
                    This system uses "Smart Upsert". If you mark attendance for a student/date/subject that already exists, it will automatically update the old record instead of creating a duplicate.
                </p>
                {message && (
                    <div className={`mt-6 p-4 w-full rounded-lg flex items-center justify-center ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MarkAttendance;
