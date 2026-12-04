
import {
    LayoutDashboard,
    Users,
    Building2,
    Settings as SettingsIcon,
    GraduationCap
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-[#090505] text-[#F0EDEB] p-5 border-r border-[#605154]/40 shrink-0">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
                <GraduationCap size={32} className="text-[#AB4D1F]" />
                <h1 className="text-xl font-bold">Student Portal</h1>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-lg ${
                            isActive
                                ? 'bg-[#5C1F0D] text-[#F0EDEB]'
                                : 'text-[#B49DA4] hover:bg-[#605154]/40 hover:text-white'
                        }`
                    }
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/students"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-lg ${
                            isActive
                                ? 'bg-[#5C1F0D] text-[#F0EDEB]'
                                : 'text-[#B49DA4] hover:bg-[#605154]/40 hover:text-white'
                        }`
                    }
                >
                    <Users size={20} />
                    <span>Students</span>
                </NavLink>

                <NavLink
                    to="/departments"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-lg ${
                            isActive
                                ? 'bg-[#5C1F0D] text-[#F0EDEB]'
                                : 'text-[#B49DA4] hover:bg-[#605154]/40 hover:text-white'
                        }`
                    }
                >
                    <Building2 size={20} />
                    <span>Departments</span>
                </NavLink>

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-lg ${
                            isActive
                                ? 'bg-[#5C1F0D] text-[#F0EDEB]'
                                : 'text-[#B49DA4] hover:bg-[#605154]/40 hover:text-white'
                        }`
                    }
                >
                    <SettingsIcon size={20} />
                    <span>Settings</span>
                </NavLink>

            </nav>
        </aside>
    );
}

export default Sidebar;
