import { useState, useEffect } from 'react';
import { Plus, Building2, Users } from 'lucide-react';
import API from '../utils/axios';

function Departments() {

    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDepartments = async () => {
        try {
            const response = await API.get('/students/departments');

            setDepartments(response.data.departments);

        } catch (error) {
            console.log('Error fetching departments:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    return (
        <div>
            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#F0EDEB]">
                        Departments
                    </h1>
                    <p className="text-[#B49DA4] mt-2">
                        Manage all academic departments
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-[#AB4D1F] hover:bg-[#8E3D18] text-white px-4 py-2.5 rounded-lg">
                    <Plus size={18} /> Add Department
                </button>
            </div>

            {/* Department Cards */}
            {loading ? (
                <p className="text-[#B49DA4]">Loading departments...</p>
            ) : departments.length === 0 ? (
                <p className="text-[#B49DA4]">No departments found</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {departments.map((department, index) => (
                        <div
                            key={index}
                            className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6"
                        >
                            <div className="flex justify-between items-center">
                                <div className="w-12 h-12 rounded-lg bg-[#5C1F0D]/40 flex items-center justify-center">
                                    <Building2 size={24} className="text-[#AB4D1F]" />
                                </div>
                            </div>

                            <h2 className="text-lg font-semibold text-[#F0EDEB] mt-5">
                                {department.name}
                            </h2>

                            <div className="flex items-center gap-2 mt-4 text-[#B49DA4]">
                                <Users size={17} />
                                <span className="text-sm">
                                    {department.students} Students
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Departments;