import { useEffect, useState } from 'react';
import { getStatus, checkNow, stopTracking } from '../services/api';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { PageTransition, Button, GradientText } from '../components/UIComponents';
import { ArrowLeft } from 'lucide-react';

const Status = () => {
    const user = JSON.parse(localStorage.getItem('priceDropUser') || '{}');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [checkingId, setCheckingId] = useState(null);
    const navigate = useNavigate();

    const fetchStatus = async () => {
        if (!user || !user.email) {
            navigate('/login');
            return;
        }
        try {
            const data = await getStatus(user.email);
            setProducts(data.products || []);
        } catch (error) {
            console.error('Failed to fetch status:', error);
            toast.error('Failed to fetch tracking dashboard');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();
    }, []);

    const handleCheckNow = async (productId) => {
        setCheckingId(productId);
        try {
            const result = await checkNow(productId);
            toast.success(result.message);
            fetchStatus();
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to check price');
        } finally {
            setCheckingId(null);
        }
    };

    const handleStopTracking = async (productId) => {
        if (window.confirm('Are you sure you want to stop tracking this product?')) {
            try {
                await stopTracking(productId);
                toast.success('Tracking stopped successfully');
                fetchStatus();
            } catch (error) {
                toast.error('Failed to stop tracking');
            }
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!products || products.length === 0) {
        return (
            <PageTransition className="flex flex-col items-center justify-center h-[60vh] text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">😴</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">No Active Tracking</h2>
                <p className="text-gray-400 mb-8 max-w-md">
                    You're not tracking any products right now. Add one to see it here!
                </p>
                <div onClick={() => navigate('/')}>
                    <Button className="px-8">Start Tracking</Button>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="container mx-auto px-4 py-8">
                <div className="mb-12 text-center">
                    <span className="text-sm font-semibold text-primary uppercase tracking-wider">Live Status</span>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white mt-2">
                        Tracking <GradientText>Dashboard</GradientText>
                    </h1>
                    <p className="text-gray-400 mt-2">Monitoring {products.length} {products.length === 1 ? 'product' : 'products'} for you.</p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 max-w-7xl mx-auto">
                    {products.map(({ product, history }) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            history={history}
                            onCheckNow={() => handleCheckNow(product._id)}
                            onStopTracking={() => handleStopTracking(product._id)}
                            checking={checkingId === product._id}
                        />
                    ))}
                </div>
            </div>
        </PageTransition>
    );
};

export default Status;
