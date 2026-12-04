import { useState, useEffect } from 'react';
import { Search, Plus, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import API from '../utils/axios';
import toast from 'react-hot-toast';
import AddStudent from '../components/AddStudent';

function Students() {

    const [showForm, setShowForm] = useState(false);
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [activeMenu, setActiveMenu] = useState(null);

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

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this student?'
        );

        if (!confirmDelete) return;

        try {
            const response = await API.delete(`/students/${id}`);

            toast.success(
                response.data.message || 'Student deleted successfully'
            );

            fetchStudents();

        } catch (error) {
            console.log('Delete Student Error:', error);

            toast.error(
                error.response?.data?.message || 'Failed to delete student'
            );
        }
    };

    const handleEdit = (student) => {
        setSelectedStudent(student);
        setShowForm(true);
        setActiveMenu(null);
    };

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase()) ||
        student.department.toLowerCase().includes(search.toLowerCase())
    );

    const closeForm = () => {
        setShowForm(false);
        setSelectedStudent(null);
    };

    return (
        <div className="min-h-screen">

            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#F0EDEB]">
                        Students
                    </h1>

                    <p className="text-[#B49DA4] mt-2">
                        Manage all registered students
                    </p>
                </div>

                <button
                    onClick={() => {
                        setSelectedStudent(null);
                        setShowForm(true);
                    }}
                    className="flex items-center gap-2 bg-[#AB4D1F] hover:bg-[#8E3D18] text-white px-4 py-2.5 rounded-lg"
                >
                    <Plus size={18} />
                    Add Student
                </button>
            </div>

            {/* Students Table */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold text-[#F0EDEB]">
                        All Students
                    </h2>

                    <span className="text-sm text-[#B49DA4]">
                        Total: {students.length}
                    </span>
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
                                filteredStudents.map((student) => (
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
                                            {student.gender || 'N/A'}
                                        </td>

                                        <td className="py-4 relative">
                                            <button
                                                onClick={() =>
                                                    setActiveMenu(
                                                        activeMenu === student.id
                                                            ? null
                                                            : student.id
                                                    )
                                                }
                                                className="text-[#B49DA4] hover:text-white"
                                            >
                                                <MoreHorizontal size={20} />
                                            </button>

                                            {activeMenu === student.id && (
                                                <div className="absolute right-8 top-8 z-20 w-36 bg-[#1A1110] border border-[#605154]/50 rounded-lg shadow-xl">

                                                    <button
                                                        onClick={() => handleEdit(student)}
                                                        className="flex items-center gap-2 w-full px-4 py-3 text-sm text-[#F0EDEB] hover:bg-[#605154]/20"
                                                    >
                                                        <Pencil size={15} />
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setActiveMenu(null);
                                                            handleDelete(student.id);
                                                        }}
                                                        className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-400 hover:bg-[#605154]/20"
                                                    >
                                                        <Trash2 size={15} />
                                                        Delete
                                                    </button>

                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add / Edit Student Modal */}
            {showForm && (
                <AddStudent
                    onClose={closeForm}
                    onStudentAdded={fetchStudents}
                    student={selectedStudent}
                />
            )}

        </div>
    );
}

export default Students;