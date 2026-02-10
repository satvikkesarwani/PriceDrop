import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Button = ({ children, variant = 'primary', className, isLoading, ...props }) => {
    const variants = {
        primary: 'btn-gradient',
        secondary: 'bg-surface border border-white/10 text-white hover:bg-white/5',
        danger: 'bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20',
        ghost: 'hover:bg-white/5 text-gray-400 hover:text-white',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                'relative flex items-center justify-center gap-2 rounded-xl py-2.5 px-6 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                className
            )}
            disabled={isLoading}
            {...props}
        >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : children}
        </motion.button>
    );
};

export const Input = ({ label, className, ...props }) => (
    <div className="space-y-1.5">
        {label && <label className="text-sm font-medium text-gray-400 ml-1">{label}</label>}
        <motion.input
            whileFocus={{ scale: 1.01 }}
            className={cn(
                'w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300',
                className
            )}
            {...props}
        />
    </div>
);

export const Card = ({ children, className, ...props }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn('glass-panel rounded-2xl p-6', className)}
        {...props}
    >
        {children}
    </motion.div>
);

export const GradientText = ({ children, className }) => (
    <span className={cn('bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary animate-gradient bg-[length:200%_auto]', className)}>
        {children}
    </span>
);

export const PageTransition = ({ children, className }) => (
    <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn('w-full', className)}
    >
        {children}
    </motion.div>
);

export const Badge = ({ children, variant = 'default', className }) => {
    const variants = {
        default: 'bg-primary/10 text-primary border-primary/20',
        success: 'bg-success/10 text-success border-success/20',
        warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        danger: 'bg-danger/10 text-danger border-danger/20',
    };

    return (
        <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border', variants[variant], className)}>
            {children}
        </span>
    );
};
