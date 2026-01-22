interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'purple' | 'indigo' | 'pink' | 'white';
  fullScreen?: boolean;
  message?: string;
}

const Loader = ({ size = 'md', color = 'blue', fullScreen = false, message }: LoaderProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-4',
  };

  const colorClasses = {
    blue: 'border-blue-600 border-t-transparent',
    purple: 'border-purple-600 border-t-transparent',
    indigo: 'border-indigo-600 border-t-transparent',
    pink: 'border-pink-600 border-t-transparent',
    white: 'border-white border-t-transparent',
  };

  const textColorClasses = {
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    indigo: 'text-indigo-600',
    pink: 'text-pink-600',
    white: 'text-white',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin`}
      />
      {message && (
        <p className={`${textColorClasses[color]} font-medium`}>{message}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8">
          {spinner}
        </div>
      </div>
    );
  }

  return spinner;
};

export default Loader;
