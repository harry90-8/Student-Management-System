import { useState, useEffect } from 'react';

import {
    Users,
    UserCheck,
    Building2,
    GraduationCap
} from 'lucide-react';

import API from '../utils/axios';

function StatsCards() {
    const [totalStudents, setTotalStudents] = useState(0);
    const [totalDepartments, setTotalDepartments] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const studentsResponse = await API.get('/students/all');

                const departmentsResponse = await API.get('/students/departments');

                setTotalStudents(studentsResponse.data.students.length);
                setTotalDepartments(departmentsResponse.data.departments.length);

            } catch (error) {
                console.log('Error fetching dashboard stats:', error);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

            {/* Total Students */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-5">
                <div className="flex justify-between items-center">
                    <p className="text-[#B49DA4] text-sm">Total Students</p>
                    <Users className="text-[#AB4D1F]" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-[#F0EDEB] mt-4">
                    {totalStudents}
                </h2>
                <p className="text-[#B49DA4] text-xs mt-2">
                    Registered students
                </p>
            </div>

            {/* Active Students */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-5">
                <div className="flex justify-between items-center">
                    <p className="text-[#B49DA4] text-sm">Active Students</p>
                    <UserCheck className="text-[#AB4D1F]" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-[#F0EDEB] mt-4">
                    —
                </h2>
                <p className="text-[#B49DA4] text-xs mt-2">
                    Status not tracked yet
                </p>
            </div>

            {/* Departments */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-5">
                <div className="flex justify-between items-center">
                    <p className="text-[#B49DA4] text-sm">Departments</p>
                    <Building2 className="text-[#AB4D1F]" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-[#F0EDEB] mt-4">
                    {totalDepartments}
                </h2>
                <p className="text-[#B49DA4] text-xs mt-2">
                    Available departments
                </p>
            </div>

            {/* Semesters */}
            <div className="bg-[#1A1110] border border-[#605154]/40 rounded-xl p-5">
                <div className="flex justify-between items-center">
                    <p className="text-[#B49DA4] text-sm">Semesters</p>
                    <GraduationCap className="text-[#AB4D1F]" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-[#F0EDEB] mt-4">
                    8
                </h2>
                <p className="text-[#B49DA4] text-xs mt-2">
                    Academic semesters
                </p>
            </div>

        </div>
    );
}

export default StatsCards;