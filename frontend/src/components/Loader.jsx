const sizeMap = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-2',
  lg: 'w-12 h-12 border-[3px]',
};

const Loader = ({ size = 'md', className = '' }) => {
  return (
    <div
      className={`${sizeMap[size]} border-primary-400/30 border-t-primary-400 rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
};

export default Loader;
