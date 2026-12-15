import React from 'react';

interface ToastBannerProps {
  message: string;
  variant?: 'success' | 'error' | 'info';
  onDismiss?: () => void;
}

const VARIANT_STYLES: Record<NonNullable<ToastBannerProps['variant']>, string> = {
  success: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200',
  error: 'border-red-500/40 bg-red-500/15 text-red-200',
  info: 'border-indigo-500/40 bg-indigo-500/15 text-indigo-200',
};

export const ToastBanner: React.FC<ToastBannerProps> = ({ message, variant = 'info', onDismiss }) => {
  return (
    <div
      role="status"
      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm ${VARIANT_STYLES[variant]}`}
    >
      <span>{message}</span>
      {onDismiss && (
        <button type="button" onClick={onDismiss} className="text-xs opacity-75 hover:opacity-100">
          Dismiss
        </button>
      )}
    </div>
  );
};
