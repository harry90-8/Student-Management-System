import { useState } from 'react';
import { Search, Bell, ChevronDown, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function DashboardHeader() {
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('admin');

        toast.success('Logged out successfully');

        navigate('/login');
    };

    return (
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

            {/* Page Heading */}
            <div>
                <h1 className="text-3xl font-bold text-[#F0EDEB]">
                    Dashboard
                </h1>
                <p className="text-[#B49DA4] mt-2">
                    Welcome to your Student Management System
                </p>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">

                {/* Search */}
                <div className="flex items-center gap-3 bg-[#1A1110] border border-[#605154]/40 rounded-lg px-4 py-2.5">
                    <Search size={18} className="text-[#B49DA4]" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent outline-none text-sm text-[#F0EDEB] w-32 placeholder:text-[#605154]"
                    />
                </div>

                {/* Notification */}
                <button className="relative p-2.5 bg-[#1A1110] border border-[#605154]/40 rounded-lg text-[#B49DA4] hover:text-white">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-[#AB4D1F] rounded-full"></span>
                </button>

                {/* Admin Profile */}
                <div className="relative">

                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="flex items-center gap-3"
                    >
                        <div className="w-10 h-10 rounded-full bg-[#5C1F0D] flex items-center justify-center text-[#F0EDEB] font-semibold">
                            A
                        </div>

                        <div className="hidden sm:block text-left">
                            <p className="text-sm font-medium text-[#F0EDEB]">
                                Admin
                            </p>
                            <p className="text-xs text-[#B49DA4]">
                                Administrator
                            </p>
                        </div>

                        <ChevronDown size={16} className="text-[#B49DA4]" />
                    </button>

                    {/* Dropdown */}
                    {showDropdown && (
                        <div className="absolute right-0 top-14 w-44 bg-[#1A1110] border border-[#605154]/40 rounded-lg shadow-xl z-50 p-2">

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-[#F0EDEB] hover:bg-[#5C1F0D] rounded-md transition"
                            >
                                <LogOut size={17} />
                                Logout
                            </button>

                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}

export default DashboardHeader;