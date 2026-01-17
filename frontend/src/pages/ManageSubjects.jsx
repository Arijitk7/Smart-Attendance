import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Book, Plus, Trash2 } from 'lucide-react';

const ManageSubjects = () => {
    const [subjects, setSubjects] = useState([]);
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchSubjects = async () => {
        try {
            const { data } = await api.get('/subjects');
            setSubjects(data);
        } catch (error) {
            console.error("Failed to fetch subjects");
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim() || !code.trim()) {
            alert('Subject Name and Code cannot be empty.');
            return;
        }

        setLoading(true);
        try {
            await api.post('/subjects', { name, code });
            setName('');
            setCode('');
            fetchSubjects(); // Refresh list
        } catch (error) {
            alert('Failed to create subject (Code might be duplicate)');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-gradient-to-r from-purple-600 to-indigo-600 p-8 rounded-2xl shadow-xl text-white">
                <div>
                    <h1 className="text-3xl font-bold">Manage Subjects</h1>
                    <p className="opacity-90 mt-2">Add and organize your curriculum</p>
                </div>
                <Book size={48} className="opacity-50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                        <Plus className="mr-2 text-purple-600" />
                        Add Subject
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subject Name</label>
                            <input
                                type="text" required
                                className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
                                placeholder="e.g. Physics"
                                value={name} onChange={e => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subject Code</label>
                            <input
                                type="text" required
                                className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
                                placeholder="e.g. PHY101"
                                value={code} onChange={e => setCode(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition"
                        >
                            {loading ? 'Adding...' : 'Add Subject'}
                        </button>
                    </form>
                </div>

                {/* List Section */}
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {subjects.map(sub => (
                        <div key={sub._id} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500 flex justify-between items-start hover:shadow-lg transition-shadow">
                            <div>
                                <h3 className="font-bold text-lg text-gray-800">{sub.name}</h3>
                                <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-md mt-2 inline-block">
                                    {sub.code}
                                </span>
                            </div>
                            {/* <button className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></button> */}
                        </div>
                    ))}
                    {subjects.length === 0 && (
                        <div className="col-span-full text-center py-10 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                            <p className="text-lg">No subjects here yet!</p>
                            <p className="text-sm mt-1">Add your first subject to get the curriculum started.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageSubjects;
