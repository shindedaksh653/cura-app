import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
export default function Login() {
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Redirect based on selected role
      if (role === 'doctor') {
        navigate('/doctor-dashboard');
      } else {
        navigate('/patient-dashboard');
      }
    } catch (err: any) {
      setError('Invalid email or password. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md bg-white min-h-screen sm:min-h-0 sm:rounded-3xl shadow-xl p-6 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="mt-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome Back 👋</h1>
            <p className="text-gray-400 text-sm">Login to continue to CURA</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl">
              {error}
            </div>
          )}

          {/* Role Toggle Switch */}
          <div className="bg-gray-100 p-1 rounded-full flex mb-6">
            <button 
              type="button"
              onClick={() => setRole('patient')}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                role === 'patient' ? 'bg-white text-teal-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Patient
            </button>
            <button 
              type="button"
              onClick={() => setRole('doctor')}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                role === 'doctor' ? 'bg-white text-teal-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Doctor
            </button>
          </div>

          {/* Inputs */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-500 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Password</label>
              <input 
                type="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-500 focus:bg-white transition-all"
              />
            </div>
            <div className="text-right">
              <button type="button" className="text-teal-600 text-xs font-medium hover:underline">Forgot Password?</button>
            </div>

            {/* Submit Button */}
            <div className="w-full mt-6">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-teal-600 text-white font-semibold py-3.5 rounded-full hover:bg-teal-700 transition-all shadow-md shadow-teal-500/20 text-sm disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </form>

          {/* Social Icons */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-xs mb-4">or continue with</p>
            <div className="flex justify-center gap-4">
              <button type="button" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-50 text-sm">G</button>
              <button type="button" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-50 text-sm">🍎</button>
              <button type="button" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-50 text-sm">f</button>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <p className="text-center text-xs text-gray-500 my-4">
          Don't have an account? <Link to="/register" className="text-teal-600 font-semibold hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}