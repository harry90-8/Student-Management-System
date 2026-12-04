import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import API from '../utils/axios';
import toast from 'react-hot-toast';

function AddStudent({ onClose, onStudentAdded, student }) {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
        semester: '',
        gender: ''
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (student) {
            setFormData({
                name: student.name || '',
                email: student.email || '',
                phone: student.phone || '',
                department: student.department || '',
                semester: student.semester || '',
                gender: student.gender || ''
            });
        }
    }, [student]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const studentData = {
                ...formData,
                semester: Number(formData.semester),
                enrollment_date: student?.enrollment_date
                    ? student.enrollment_date.slice(0, 10)
                    : null
            };

            let response;

            if (student) {
                response = await API.put(
                    `/students/${student.id}`,
                    studentData
                );
            } else {
                response = await API.post(
                    '/students/add',
                    studentData
                );
            }

            toast.success(
                response.data.message ||
                (student ? 'Student updated successfully' : 'Student added successfully')
            );

            if (onStudentAdded) {
                await onStudentAdded();
            }

            onClose();

        } catch (error) {
            console.log('Student Error:', error);

            toast.error(
                error.response?.data?.message || 'Something went wrong'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1A1110] border border-[#605154]/50 rounded-xl p-7 w-full max-w-xl">

                {/* Heading */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-[#F0EDEB]">
                            {student ? 'Edit Student' : 'Add New Student'}
                        </h2>

                        <p className="text-sm text-[#B49DA4] mt-1">
                            Enter student information below
                        </p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X className="text-[#B49DA4] hover:text-white" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm text-[#B49DA4] mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter student name"
                            required
                            className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm text-[#B49DA4] mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter student email"
                            required
                            className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm text-[#B49DA4] mb-2">
                            Phone Number
                        </label>

                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                        />
                    </div>

                    {/* Department and Semester */}
                    <div className="grid grid-cols-2 gap-4">

                        <div>
                            <label className="block text-sm text-[#B49DA4] mb-2">
                                Department
                            </label>

                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                            >
                                <option value="">Select</option>
                                <option value="Information Technology">Information Technology</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Software Engineering">Software Engineering</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-[#B49DA4] mb-2">
                                Semester
                            </label>

                            <select
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                            >
                                <option value="">Select</option>

                                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                    <option key={num} value={num}>
                                        Semester {num}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block text-sm text-[#B49DA4] mb-2">
                            Gender
                        </label>

                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-lg border border-[#605154] text-[#B49DA4] hover:bg-[#605154]/20"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2.5 rounded-lg bg-[#AB4D1F] text-white hover:bg-[#8E3D18] disabled:opacity-50"
                        >
                            {loading
                                ? (student ? 'Updating...' : 'Adding...')
                                : (student ? 'Update Student' : 'Add Student')
                            }
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default AddStudent;