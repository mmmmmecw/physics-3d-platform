/**
 * Simple toast notification utility
 * Provides a lightweight replacement for react-hot-toast
 */

interface ToastOptions {
  duration?: number;
  position?: 'top-center' | 'top-left' | 'top-right' | 'bottom-center' | 'bottom-left' | 'bottom-right';
}

const defaultOptions: ToastOptions = {
  duration: 3000,
  position: 'top-right',
};

/**
 * Show a success toast notification
 */
export function showSuccess(message: string, options?: ToastOptions) {
  const opts = { ...defaultOptions, ...options };
  console.log('✅ Success:', message);
  
  // Browser notification if available
  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    new Notification('Success', { body: message });
  }
}

/**
 * Show an error toast notification
 */
export function showError(message: string, options?: ToastOptions) {
  const opts = { ...defaultOptions, ...options };
  console.error('❌ Error:', message);
  
  // Browser notification if available
  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    new Notification('Error', { body: message });
  }
}

/**
 * Show an info toast notification
 */
export function showInfo(message: string, options?: ToastOptions) {
  const opts = { ...defaultOptions, ...options };
  console.log('ℹ️ Info:', message);
}

/**
 * Default export for backward compatibility
 */
const toast = {
  success: showSuccess,
  error: showError,
  info: showInfo,
};

export default toast;
