import { useState, useEffect } from 'react';
import { Search, Plus, MoreHorizontal } from 'lucide-react';
import API from '../utils/axios';
import AddStudent from './AddStudent';

function RecentStudents() {

    const [showForm, setShowForm] = useState(false);
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    // Get Students From Database
    const fetchStudents = async () => {
        try {
            const response = await API.get('/students/all');

            setStudents(response.data.students);

        } catch (error) {
            console.log('Error fetching students:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Search Students
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase()) ||
        student.department.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="mt-10 bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6">

            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                <div>
                    <h2 className="text-xl font-bold text-[#F0EDEB]">
                        Recent Students
                    </h2>

                    <p className="text-sm text-[#B49DA4] mt-1">
                        Manage your recently added students
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 bg-[#AB4D1F] hover:bg-[#8E3D18] text-white px-4 py-2 rounded-lg"
                >
                    <Plus size={18} />
                    Add Student
                </button>

            </div>

            {/* Search */}
            <div className="flex items-center gap-3 bg-[#090505] border border-[#605154]/40 rounded-lg px-4 py-3 mb-5">

                <Search size={18} className="text-[#B49DA4]" />

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search students..."
                    className="bg-transparent outline-none text-[#F0EDEB] w-full placeholder:text-[#605154]"
                />

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead>
                        <tr className="border-b border-[#605154]/40 text-[#B49DA4] text-sm">
                            <th className="py-4">Student</th>
                            <th className="py-4">Department</th>
                            <th className="py-4">Semester</th>
                            <th className="py-4">Gender</th>
                            <th className="py-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="5" className="py-6 text-center text-[#B49DA4]">
                                    Loading students...
                                </td>
                            </tr>
                        ) : filteredStudents.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="py-6 text-center text-[#B49DA4]">
                                    No students found
                                </td>
                            </tr>
                        ) : (
                            filteredStudents.slice(0, 5).map((student) => (
                                <tr
                                    key={student.id}
                                    className="border-b border-[#605154]/30 text-[#F0EDEB]"
                                >
                                    <td className="py-4">
                                        <p className="font-medium">
                                            {student.name}
                                        </p>

                                        <p className="text-xs text-[#B49DA4] mt-1">
                                            {student.email}
                                        </p>
                                    </td>

                                    <td className="py-4 text-sm text-[#B49DA4]">
                                        {student.department}
                                    </td>

                                    <td className="py-4 text-sm">
                                        {student.semester}
                                    </td>

                                    <td className="py-4 text-sm text-[#B49DA4]">
                                        {student.gender}
                                    </td>

                                    <td className="py-4">
                                        <button className="text-[#B49DA4] hover:text-white">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}

                    </tbody>
                </table>

            </div>

            {/* Add Student Modal */}
            {showForm && (
                <AddStudent
                    onClose={() => setShowForm(false)}
                    onStudentAdded={fetchStudents}
                />
            )}

        </div>
    );
}

export default RecentStudents;