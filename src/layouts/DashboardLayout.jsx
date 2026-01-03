import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';

const DashboardLayout = () => {
    return (
        <div className="min-h-screen bg-surface-50">
            <Navbar />

            {/* Main Content */}
            <div className="py-8">
                <main>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
