import { useState, useEffect } from 'react';
import { UserPlus } from 'lucide-react';
import API from '../utils/axios';

function RecentActivity() {

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    const getTimeAgo = (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);

        if (isNaN(seconds)) return 'Recently';

        if (seconds < 60) return 'Just now';

        const minutes = Math.floor(seconds / 60);

        if (minutes < 60) return `${minutes} minutes ago`;

        const hours = Math.floor(minutes / 60);

        if (hours < 24) return `${hours} hours ago`;

        const days = Math.floor(hours / 24);

        return `${days} days ago`;
    };

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const response = await API.get('/students/all');

                const recentStudents = response.data.students.slice(0, 4);

                setActivities(recentStudents);

            } catch (error) {
                console.log('Error fetching activities:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, []);

    return (
        <div className="mt-10 bg-[#1A1110] border border-[#605154]/40 rounded-xl p-6">

            <div className="mb-6">
                <h2 className="text-xl font-bold text-[#F0EDEB]">
                    Recent Activity
                </h2>

                <p className="text-sm text-[#B49DA4] mt-1">
                    Latest student registrations
                </p>
            </div>

            {loading ? (
                <p className="text-sm text-[#B49DA4]">
                    Loading activities...
                </p>
            ) : activities.length === 0 ? (
                <p className="text-sm text-[#B49DA4]">
                    No recent activities found
                </p>
            ) : (
                <div className="space-y-6">

                    {activities.map((activity) => {

                        return (
                            <div key={activity.id} className="flex gap-4">

                                <div className="w-10 h-10 shrink-0 rounded-lg bg-[#5C1F0D]/40 flex items-center justify-center">
                                    <UserPlus size={20} className="text-[#AB4D1F]" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex flex-wrap justify-between gap-2">

                                        <h3 className="text-sm font-semibold text-[#F0EDEB]">
                                            New student added
                                        </h3>

                                        <span className="text-xs text-[#605154]">
                                            {getTimeAgo(activity.created_at)}
                                        </span>

                                    </div>

                                    <p className="text-sm text-[#B49DA4] mt-1">
                                        {activity.name} was added to {activity.department}
                                    </p>
                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}

export default RecentActivity;