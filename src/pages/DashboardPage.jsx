import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import RecommendationRow from '@/components/RecommendationRow';
import LoadingSpinner from '@/components/LoadingSpinner';
import statsService from '@/services/statsService';
import { Book, CheckCircle, Clock } from 'lucide-react';

const DashboardPage = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await statsService.getStats();
                setStats(data);
            } catch (err) {
                console.error('Failed to load stats:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        {
            label: 'Total Books',
            value: stats?.total_books || 0,
            icon: Book,
            color: 'text-primary-600',
            bg: 'bg-primary-100',
        },
        {
            label: 'Available',
            value: stats?.books_available || 0,
            icon: CheckCircle,
            color: 'text-emerald-600',
            bg: 'bg-emerald-100',
        },
        {
            label: 'Borrowed',
            value: stats?.books_borrowed || 0,
            icon: Clock,
            color: 'text-amber-600',
            bg: 'bg-amber-100',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-heading font-bold text-surface-900">
                    Welcome Back, {user?.username || 'User'}!
                </h1>
                <p className="mt-2 text-surface-500 text-lg">
                    Here's what's happening in your library today.
                </p>
            </div>

            {/* Stats Cards */}
            {loading ? (
                <div className="py-12 flex justify-center">
                    <LoadingSpinner message="Loading dashboard..." />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {statCards.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.label} className="card p-6 flex items-center space-x-4">
                                <div className={`p-4 rounded-xl ${stat.bg}`}>
                                    <Icon className={`w-8 h-8 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-surface-500">{stat.label}</p>
                                    <p className="text-3xl font-heading font-bold text-surface-900">{stat.value}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* AI Recommendations Section */}
            <div className="card p-6 sm:p-8">
                <RecommendationRow />
            </div>
        </div>
    );
};

export default DashboardPage;
