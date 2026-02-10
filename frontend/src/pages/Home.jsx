import InputForm from '../components/InputForm';
import { PageTransition, GradientText } from '../components/UIComponents';
import { Search, Bell, TrendingDown } from 'lucide-react';

const Home = () => {
    return (
        <PageTransition>
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)]">
                <div className="text-center mb-12 max-w-2xl px-4 relative">
                    <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>

                    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                        <GradientText>PriceDrop</GradientText> Tracker
                    </h1>
                    <p className="text-xl text-gray-400 leading-relaxed">
                        Never overpay again. Paste a link, set your target, and we'll notify you the moment the price drops.
                    </p>
                </div>

                <InputForm />

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl px-4">
                    <div className="glass-panel p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary">
                            <Search className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Paste URL</h3>
                        <p className="text-sm text-gray-400">Copy product link from Amazon or Flipkart</p>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-secondary">
                            <TrendingDown className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Set Target</h3>
                        <p className="text-sm text-gray-400">Define your desired price point</p>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-accent">
                            <Bell className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Get Notified</h3>
                        <p className="text-sm text-gray-400">Receive email alerts instantly on drop</p>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Home;
