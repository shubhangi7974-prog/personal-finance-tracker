import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-7xl font-bold text-white mb-2">404</h1>
      <p className="text-slate-400 mb-6">The page you're looking for doesn't exist.</p>
      <Link to="/dashboard" className="btn-primary flex items-center gap-2">
        <FaHome className="text-xs" /> Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
