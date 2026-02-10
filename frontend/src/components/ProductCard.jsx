import { format } from 'date-fns';
import { ExternalLink, RefreshCw, Trash2, TrendingDown, Clock, Bell } from 'lucide-react';
import { Card, Button, Badge } from './UIComponents';

const ProductCard = ({ product, history, onCheckNow, onStopTracking, checking }) => {
    if (!product) return null;

    const lastChecked = product.updatedAt ? new Date(product.updatedAt) : new Date();

    return (
        <Card className="overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Image Section */}
                <div className="w-full lg:w-1/3 bg-white p-6 rounded-2xl flex items-center justify-center relative group">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-64 object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                        <Badge className="bg-gray-900/10 text-gray-900 border-gray-900/20 backdrop-blur-md">
                            {product.platform}
                        </Badge>
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-2/3 flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-2xl font-bold text-white leading-tight pr-4">
                                {product.title}
                            </h2>
                            <a
                                href={product.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <ExternalLink className="w-5 h-5" />
                            </a>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <p className="text-sm text-gray-400 mb-1">Current Price</p>
                                <p className="text-3xl font-bold text-white">₹{product.currentPrice.toLocaleString()}</p>
                            </div>
                            <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 relative overflow-hidden">
                                <div className="absolute right-0 top-0 p-3 opacity-10">
                                    <Bell className="w-12 h-12" />
                                </div>
                                <p className="text-sm text-primary mb-1">Target Price</p>
                                <p className="text-3xl font-bold text-primary">₹{product.targetPrice.toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                            <Clock className="w-4 h-4" />
                            <span>Last checked: {format(lastChecked, 'PP p')}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                        <Button
                            onClick={onCheckNow}
                            isLoading={checking}
                            variant="primary"
                            className="flex-1"
                        >
                            <RefreshCw className={`w-4 h-4 mr-2 ${checking ? 'animate-spin' : ''}`} />
                            Check Price Now
                        </Button>

                        <Button
                            onClick={onStopTracking}
                            variant="danger"
                            className="flex-1 sm:flex-none"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Stop Tracking
                        </Button>
                    </div>
                </div>
            </div>

            {/* Price History */}
            {history && history.length > 0 && (
                <div className="mt-8 pt-8 border-t border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <TrendingDown className="w-5 h-5 text-primary" />
                        Price History
                    </h3>
                    <div className="bg-white/5 rounded-xl p-4 overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/10 text-gray-400 text-sm">
                                    <th className="pb-3 pl-2">Date</th>
                                    <th className="pb-3">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {history.slice().reverse().slice(0, 5).map((log, index) => (
                                    <tr key={index} className="text-gray-300">
                                        <td className="py-3 pl-2 text-sm">{format(new Date(log.checkedAt), 'MMM d, h:mm a')}</td>
                                        <td className="py-3 font-medium">₹{log.price.toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {history.length === 0 && (
                            <p className="text-gray-500 text-center py-4">No price changes recorded yet.</p>
                        )}
                    </div>
                </div>
            )}
        </Card>
    );
};

export default ProductCard;
