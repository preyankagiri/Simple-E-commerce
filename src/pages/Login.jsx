import React, { useState } from 'react';
import { data, useNavigate } from 'react-router-dom';
import { setToken } from './Auth';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {

        try {
            const credentials = {
                username: 'mor_2314',
                password: '83r5^_'
            };

            await fetch('https://fakestoreapi.com/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials)
            })
                .then(response => response.json())
                .then(data => {
                    localStorage.setItem('token', data.token)
                    navigate('/')
                    console.log('data ', data)
                })




        } catch (err) {
            console.log('error', err)
            alert(err.message);
        }
    };

    return (
        <div className='p-4  flex gap-4   justify-start bg-gray-100'>
            <div className='w-full max-w-xs sm:max-w-sm md:max-w-md bg-white p-6 rounded shadow'>
                <h1 className='text-2xl font-bold mb-4 text-center'>Login</h1>

                <input
                    type='text'
                    placeholder='Username'
                    className='border p-2 w-1/2  sm:w-50 md:w-60 mb-3  mr-1.5'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type='password'
                    placeholder='Password'
                    className='border p-2 w-1/2  sm:w-50 md:w-60 mb-3 '
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className='bg-blue-500 text-white p-2 w-full rounded'
                >
                    Login
                </button>
            </div>
        </div>
    );
}