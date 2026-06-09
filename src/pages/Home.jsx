import React from 'react';
import { Doughnut } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);
export default function Home() {
    const salesData = {
        labels: ['Completed', 'Pending', 'Cancelled'],
        datasets: [
            {
                label: 'Sales Progress',
                data: [300, 100, 50],
                backgroundColor: [
                    '#3b82f6', // Blue
                    '#f59e0b', // Amber
                    '#ef4444', // Red
                ],
                borderColor: ['#ffffff', '#ffffff', '#ffffff'],
                borderWidth: 2,
            }
        ]
    };

    return (
        <div className='space-y-8'>
            <h2 className="text-3xl font-semibold mb-4">Home Overview</h2>
            <p>Welcome to your dashboard home. Quick stats and updates appear here.</p>

            {/* Example core features */}
            <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6  ">
                <div className="p-4 rounded shadow bg-white">
                    <h3 className="font-bold">Users</h3>
                    <p className="text-2xl mt-2">120</p>
                </div>
                <div className="p-4 rounded shadow bg-white">
                    <h3 className="font-bold">Revenue</h3>
                    <p className="text-2xl mt-2">$4,500</p>
                </div>
                <div className="p-4 rounded shadow bg-white">
                    <h3 className="font-bold">Orders</h3>
                    <p className="text-2xl mt-2">78</p>
                </div>
            </div>
            <div className='flex  p-6 w-250 h-180 bg-white rounded-lg shadow hover:shadow-lg transition-all'>
                <h3 className='font-semibold text-gray-700 mb-4'>Sales Progress</h3>
                <div className=' w-48 sm:w-60 lg:w-72'>
                    <Doughnut data={salesData} />
                </div>
            </div>
        </div>
    );
}
