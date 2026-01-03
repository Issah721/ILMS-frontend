import React, { useEffect, useState } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorAlert from '@/components/ErrorAlert';
import statsService from '@/services/statsService';
import { Book, Users, CheckCircle, Clock } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchStats = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await statsService.getStats();
            setStats(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load statistics');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const statCards = [
        {
            name: 'Total Books',
            value: stats?.total_books || 0,
            icon: Book,
            color: 'bg-primary-500',
        },
        {
            name: 'Total Users',
            value: stats?.total_users || 0,
            icon: Users,
            color: 'bg-green-500',
        },
        {
            name: 'Books Available',
            value: stats?.books_available || 0,
            icon: CheckCircle,
            color: 'bg-blue-500',
        },
        {
            name: 'Books Borrowed',
            value: stats?.books_borrowed || 0,
            icon: Clock,
            color: 'bg-yellow-500',
        },
    ];

    return (
        <div className="px-4 py-6 sm:px-0">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

            {loading && <LoadingSpinner message="Loading statistics..." />}

            {error && (
                <ErrorAlert
                    message={error}
                    onRetry={fetchStats}
                />
            )}

            {!loading && !error && (
                <>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {statCards.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
                                    <div className="p-5">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0">
                                                <div className={`rounded-md ${item.color} p-3`}>
                                                    <Icon className="h-6 w-6 text-white" />
                                                </div>
                                            </div>
                                            <div className="ml-5 w-0 flex-1">
                                                <dl>
                                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                                        {item.name}
                                                    </dt>
                                                    <dd className="text-3xl font-semibold text-gray-900">
                                                        {item.value}
                                                    </dd>
                                                </dl>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">System Overview</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                                <span className="text-sm text-gray-600">Library Utilization</span>
                                <span className="text-sm font-medium text-gray-900">
                                    {stats?.total_books > 0
                                        ? Math.round((stats?.books_borrowed / stats?.total_books) * 100)
                                        : 0}%
                                </span>
                            </div>
                            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                                <span className="text-sm text-gray-600">Availability Rate</span>
                                <span className="text-sm font-medium text-gray-900">
                                    {stats?.total_books > 0
                                        ? Math.round((stats?.books_available / stats?.total_books) * 100)
                                        : 0}%
                                </span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminDashboard;
