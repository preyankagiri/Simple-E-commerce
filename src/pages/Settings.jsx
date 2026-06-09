
import React, { useState } from 'react';

export default function Settings() {
    const [editProfile, setEditProfile] = useState(false);
    const [changePassword, setChangePassword] = useState(false);
    const [profileData, setProfileData] = useState({
        name: '',
        email: ''
    });
    const [passwordData, setPasswordData] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('');
    const handleProfileSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('https://your-api.com/update-profile', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(profileData),
            });
            const data = await response.json();
            if (response.ok) {
                setMessage('Profile updated successfully!');
            } else {
                setMessage(data.error || 'Failed to update profile.');
            }

        } catch (err) {
            setMessage('Something went wrong!');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='p-6'>
            <div className=' flex text-center'>
                <h2 className="text-3xl font-bold mb-6">Settings</h2>
            </div>
            <p className='flex text-center mt-4.5 mb-4.5 bg-gray-300'>Account Setting</p>
            <div className='flex space-x-4 mb-6 md:w-5 lg:w-7'>
                <button
                    onClick={() => { setEditProfile(true); setChangePassword(false); }}
                    className={`px-4 py-2 rounded font-medium hover:cursor-pointer ${editProfile ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'
                        }`}
                >
                    Edit Profile
                </button>

                <button onClick={() => { setEditProfile(false); setChangePassword(true); }}
                    className={`px-4 py-2 rounded font-medium  hover:cursor-pointer ${changePassword ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'
                        }`}
                >
                    Change Password
                </button>
            </div>
            {editProfile && (
                <div className='bg-white p-6 rounded shadow-md w-full max-w-md'>
                    <h3 className='text-xl font-semibold mb-4'>Edit Profile</h3>
                    <form className='space-y-4'>
                        <div>
                            <label className='block mb-1 font-medium'> Name </label>
                            <input
                                type='text'
                                className='w-full border p-2 rounded'
                                placeholder="Enter your Name"
                                value={profileData.name}
                                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className='block mb-1 font-medium'>Email</label>
                            <input
                                type='email'
                                className='w-full border p-2 rounded'
                                placeholder='Enter your email'
                                value={profileData.email}
                                onChange={(e) => profileData({ ...profileData, email: e.target.value })}
                            />
                        </div>
                        <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'>
                            Save Changes
                        </button>
                    </form>
                </div>
            )}

            {changePassword && (
                <div className='bg-white p-6 rounded shadow-md w-full max-w-md'>
                    <h3 className='text-xl font-semibold mb-4'>Change Password</h3>
                    <form className='space-y-4'>
                        <div>
                            <label className='block mb-1 font-medium'>New Password</label>
                            <input type='password'
                                className='w-full border p-2 rounded'
                                placeholder='Enter your password'
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className='block mb-1 font-medium'>Confirm Password</label>
                            <input type='password'
                                className='w-full border p-2 rounded'
                                placeholder='Confirm new password'
                                value={passwordData.confirmPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                            />
                        </div>
                        <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'>
                            Update Password
                        </button>
                    </form>
                </div>
            )}
        </div >
    );
}
