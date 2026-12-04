import { useState } from 'react';
import AddStudentForm from '../components/AddStudent';

function AddStudent() {
    const [showForm, setShowForm] = useState(true);

    return (
        <div className="text-[#F0EDEB]">
            <div className="mb-8">
                <h1 className="text-2xl font-bold">Add New Student</h1>
                <p className="text-sm text-[#B49DA4] mt-1">
                    Add a new student to the system
                </p>
            </div>

            {showForm && (
                <AddStudentForm
                    onClose={() => setShowForm(false)}
                />
            )}
        </div>
    );
}

export default AddStudent;