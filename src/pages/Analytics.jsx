import React, { useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export default function Analytics() {
    const [lineData] = useState({
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Revenue',
            data: [3000, 4000, 3200, 5000, 4200, 6000],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.3)',
            tension: 0.4,
            fill: true
        }]
    });

    const [barData] = useState({
        labels: ['Home', 'Analytics', 'Settings', 'Users', 'Orders'],
        datasets: [{
            label: 'Visits',
            data: [120, 190, 100, 170, 90],
            backgroundColor: ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6']
        }]
    });

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">Analytics Dashboard</h2>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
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

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 rounded shadow bg-white">
                    <h3 className="font-semibold mb-2">Revenue Over Time</h3>
                    <Line data={lineData} />
                </div>
                <div className="p-4 rounded shadow bg-white">
                    <h3 className="font-semibold mb-2">Page Visits</h3>
                    <Bar data={barData} />
                </div>
            </div>

            {/* Recent Users */}
            <div className="p-4 rounded shadow bg-white">
                <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
                <table className="w-full border">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="border px-8 py-3">Name</th>
                            <th className="border px-8 py-3">Email</th>
                            <th className="border px-8 py-3">Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="hover:bg-gray-50">
                            <td className="border p-2">John Doe</td>
                            <td className="border p-2">john@example.com</td>
                            <td className="border p-2">Admin</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="border p-2">Jane Smith</td>
                            <td className="border p-2">jane@example.com</td>
                            <td className="border p-2">User</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="border p-2">Alex Brown</td>
                            <td className="border p-2">alex@example.com</td>
                            <td className="border p-2">User</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
