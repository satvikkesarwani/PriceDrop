import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Button, Input, Card, GradientText, PageTransition } from '../components/UIComponents';
import { TrendingDown } from 'lucide-react';

const Login = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (name && email) {
            setIsLoading(true);
            try {
                const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
                const response = await axios.post(`${API_URL}/user/login`, { name, email });

                localStorage.setItem('priceDropUser', JSON.stringify(response.data.user));
                toast.success(response.data.message);
                window.location.href = "/";
            } catch (error) {
                console.error(error);
                toast.error(error.response?.data?.error || 'Login failed');
            } finally {
                setIsLoading(false);
            }
        } else {
            toast.error('Please enter both name and email');
        }
    };

    return (
        <PageTransition className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-background">
                <div className="absolute top-0 -left-4 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            <Card className="w-full max-w-md relative z-10 border-white/10 shadow-2xl backdrop-blur-xl">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl mb-4 border border-white/10 ring-1 ring-white/5">
                        <TrendingDown className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                        Welcome to <GradientText>PriceDrop</GradientText>
                    </h2>
                    <p className="text-gray-400">Track prices & save money effortlessly.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="e.g. Satvik Kesarwani"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Button
                        type="submit"
                        isLoading={isLoading}
                        className="w-full text-lg shadow-primary/25 shadow-lg"
                    >
                        Start Tracking
                    </Button>
                </form>
            </Card>
        </PageTransition>
    );
};

export default Login;
