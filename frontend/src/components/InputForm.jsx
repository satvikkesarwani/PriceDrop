import { useState } from 'react';
import { trackProduct, previewProduct } from '../services/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from './UIComponents';
import { ArrowRight, Link as LinkIcon, Bell, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const InputForm = () => {
    const user = JSON.parse(localStorage.getItem('priceDropUser') || '{}');
    const [step, setStep] = useState(1);
    const [url, setUrl] = useState('');
    const [productPreview, setProductPreview] = useState(null);
    const [targetPrice, setTargetPrice] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePreview = async (e) => {
        e.preventDefault();

        if (!url.includes('amazon') && !url.includes('flipkart')) {
            toast.error('Please enter a valid Amazon or Flipkart URL');
            return;
        }

        setLoading(true);
        try {
            const data = await previewProduct(url);
            setProductPreview(data);
            setStep(2);
            toast.success('Product found!');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to fetch product details');
        } finally {
            setLoading(false);
        }
    };

    const handleTrack = async (e) => {
        e.preventDefault();

        if (!user || !user.email) {
            toast.error('User email not found. Please sign in again.');
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            await trackProduct({
                url,
                targetPrice,
                email: user.email,
            });
            toast.success('Tracking started successfully!');
            navigate('/status');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to start tracking');
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
                {step === 1 ? (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        <Card className="relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>

                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                <LinkIcon className="w-6 h-6 text-primary" />
                                Paste Product URL
                            </h2>

                            <form onSubmit={handlePreview} className="space-y-4">
                                <Input
                                    type="url"
                                    placeholder="https://www.amazon.in/dp/..."
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    required
                                    className="h-14 text-lg"
                                />
                                <div className="pt-2">
                                    <Button
                                        type="submit"
                                        isLoading={loading}
                                        className="w-full h-12 text-lg"
                                    >
                                        Find Product <ArrowRight className="w-5 h-5" />
                                    </Button>
                                </div>
                            </form>

                            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-400">
                                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-success" /> Amazon Supported</span>
                                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-success" /> Flipkart Supported</span>
                            </div>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <Card>
                            <div className="flex flex-col md:flex-row gap-6 mb-8">
                                <div className="w-full md:w-1/3 bg-white/5 rounded-xl p-4 flex items-center justify-center">
                                    <img
                                        src={productPreview.image}
                                        alt={productPreview.title}
                                        className="max-h-48 object-contain mix-blend-multiply"
                                    />
                                </div>
                                <div className="w-full md:w-2/3 space-y-3">
                                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-gray-300 border border-white/10 uppercase tracking-wider">
                                        {productPreview.platform}
                                    </span>
                                    <h3 className="text-xl font-bold text-white leading-tight line-clamp-2">
                                        {productPreview.title}
                                    </h3>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-bold text-success">
                                            ₹{productPreview?.price?.toLocaleString() || 'N/A'}
                                        </span>
                                        <span className="text-sm text-gray-400">Current Price</span>
                                    </div>
                                </div>
                            </div>

                            <form onSubmit={handleTrack} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">
                                        Alert me when price drops below
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">₹</span>
                                        <Input
                                            type="number"
                                            value={targetPrice}
                                            onChange={(e) => setTargetPrice(e.target.value)}
                                            placeholder="Enter target amount"
                                            className="pl-8 text-xl font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        onClick={() => setStep(1)}
                                        className="w-1/3"
                                    >
                                        Back
                                    </Button>
                                    <Button
                                        type="submit"
                                        isLoading={loading}
                                        className="w-2/3"
                                    >
                                        <Bell className="w-5 h-5" /> Start Tracking
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default InputForm;
