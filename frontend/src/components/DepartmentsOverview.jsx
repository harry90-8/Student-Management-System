import { useState, useEffect } from 'react';

import {
    Code,
    Monitor,
    Cpu,
    Database,
    Network,
    Briefcase
} from 'lucide-react';

import API from '../utils/axios';

function DepartmentsOverview() {

    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    const departmentIcons = [
        Monitor,
        Code,
        Cpu,
        Database,
        Network,
        Briefcase
    ];

    useEffect(() => {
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

        fetchDepartments();
    }, []);

    return (
        <div className="mt-10">

            <div className="mb-6">
                <h2 className="text-xl font-bold text-[#F0EDEB]">
                    Departments Overview
                </h2>

                <p className="text-sm text-[#B49DA4] mt-1">
                    Students distribution across departments
                </p>
            </div>

            {loading ? (
                <p className="text-[#B49DA4]">Loading departments...</p>
            ) : departments.length === 0 ? (
                <p className="text-[#B49DA4]">No departments found</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                    {departments.map((department, index) => {
                        const Icon = departmentIcons[index % departmentIcons.length];

                        return (
                            <div
                                key={department.name}
                                className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-5 hover:border-[#AB4D1F]/60 transition"
                            >
                                <div className="flex justify-between items-center">

                                    <div className="w-11 h-11 rounded-lg bg-[#5C1F0D]/40 flex items-center justify-center">
                                        <Icon size={23} className="text-[#AB4D1F]" />
                                    </div>

                                    <span className="text-xs text-[#B49DA4]">
                                        Department
                                    </span>

                                </div>

                                <h3 className="text-[#F0EDEB] font-semibold mt-5">
                                    {department.name}
                                </h3>

                                <p className="text-sm text-[#B49DA4] mt-2">
                                    {department.students} Students
                                </p>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}

export default DepartmentsOverview;