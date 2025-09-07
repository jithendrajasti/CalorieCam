import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OTPPage = () => {
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();
    const { login,email,password } = useAuth();

    const handleVerify = (e) => {
        e.preventDefault();
        console.log('Verifying OTP:', otp);
        
        // Assuming OTP is correct
        login(email,password);
        navigate('/');
    };

    return (
        <div className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-xl text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
            <p className="text-gray-600 mb-6">An OTP has been sent to your email address. Please enter it below.</p>
            <form onSubmit={handleVerify} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 sr-only">Enter OTP</label>
                    <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                        className="form-input w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm text-center text-2xl tracking-widest focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition"
                        placeholder="_ _ _ _ _ _"
                        maxLength="6"
                    />
                </div>
                <button 
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
                >
                    Verify & Continue
                </button>
            </form>
        </div>
    );
};

export default OTPPage;