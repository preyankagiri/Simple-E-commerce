import React, { useState } from 'react';
import profilePic from '../img/IMG_4192.jpg';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Dashboard() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const location = useLocation();

    return (
        <div className={`flex min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-800'}`}>
            {/* Sidebar */}
            <aside className={`transition-all duration-300 p-5 shadow min-h-screen ${isSidebarOpen ? 'w-64' : ' w-10 -z-50 lg:w-20'} ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
                <h1 className="text-sm lg:text-2xl font-bold mb-6">Dashboard</h1>
                <ul className="space-y-4">
                    <li className={location.pathname === '/home' ? 'bg-blue-500 text-white p-2 rounded' : 'p-2 rounded hover:bg-gray-200'}><Link to="/">Home</Link></li>
                    <li className={location.pathname === '/products' ? 'bg-blue-500 text-white p-2 rounded' : 'p-2 rounded hover:bg-gray-200'}><Link to="/products">Products</Link></li>
                    <li className={location.pathname === '/analytics' ? 'bg-blue-500 text-white p-2 rounded' : 'p-2 rounded hover:bg-gray-200'}><Link to="/analytics">Analytics</Link></li>
                    <li className={location.pathname === '/settings' ? 'bg-blue-500 text-white p-2 rounded' : 'p-2 rounded hover:bg-gray-200'}><Link to="/settings">Settings</Link></li>
                </ul>
            </aside>

            {/* Main Content */}
            <div className=" flex flex-col overflow-hidden  lg:flex-1 p-6">
                <div>

                </div>
                <header className={`flex justify-between  items-center mb-6 p-1 w-full lg:p-4 shadow bg-gray-500 `}>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>{isSidebarOpen ? '✖' : '☰'}</button>
                    <h1 className="text-2xl font-bold">Preyanka's Dashboard</h1>
                    <div className="flex items-center space-x-3">
                        <button onClick={() => setIsDarkMode(!isDarkMode)}>{isDarkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}</button>
                        <img src={profilePic} alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                    </div>
                </header>

                {/* Render the page content here */}
                <Outlet />
            </div>
        </div>
    );
}
