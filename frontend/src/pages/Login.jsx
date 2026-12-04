
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await axios.post(
                '/api/admin/login',
                {
                    email,
                    password
                }
            );

            if (response.data.success) {
                localStorage.setItem('adminToken', response.data.token);
                localStorage.setItem('admin', JSON.stringify(response.data.admin));

                toast.success('Login successful');

                navigate('/');
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Login failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center">

            <div className="w-full max-w-md bg-[#1A1110] border border-[#605154]/40 rounded-xl p-8">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-semibold text-[#F0EDEB]">
                        Admin Login
                    </h1>

                    <p className="text-[#B49DA4] text-sm mt-2">
                        Login to access your dashboard
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block text-sm text-[#F0EDEB] mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-[#F0EDEB] mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            className="w-full bg-[#090505] border border-[#605154]/50 rounded-lg px-4 py-3 text-[#F0EDEB] outline-none focus:border-[#AB4D1F]"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#AB4D1F] hover:bg-[#8F3D18] disabled:opacity-60 text-white font-medium py-3 rounded-lg transition"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;
