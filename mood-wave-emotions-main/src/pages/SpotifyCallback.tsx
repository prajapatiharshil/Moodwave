import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { musicService } from '@/services/musicService';
import { Loader2 } from 'lucide-react';

const SpotifyCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get('code');
    const errorParam = searchParams.get('error');

    if (errorParam) {
      setStatus('error');
      setError(errorParam);
      setTimeout(() => navigate('/'), 3000);
      return;
    }

    if (code) {
      musicService
        .handleSpotifyCallback(code)
        .then(() => {
          setStatus('success');
          setTimeout(() => navigate('/'), 2000);
        })
        .catch((err) => {
          setStatus('error');
          setError(err.message || 'Failed to authenticate with Spotify');
          setTimeout(() => navigate('/'), 3000);
        });
    } else {
      setStatus('error');
      setError('No authorization code received');
      setTimeout(() => navigate('/'), 3000);
    }
  }, [searchParams, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="text-center space-y-4">
        {status === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 animate-spin mx-auto text-white" />
            <p className="text-white text-lg">Connecting to Spotify...</p>
          </>
        )}
        {status === 'success' && (
          <>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="text-white text-lg">Successfully connected to Spotify!</p>
            <p className="text-white/60 text-sm">Redirecting...</p>
          </>
        )}
        {status === 'error' && (
          <>
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <p className="text-white text-lg">Authentication failed</p>
            <p className="text-white/60 text-sm">{error}</p>
            <p className="text-white/40 text-xs">Redirecting...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default SpotifyCallback;
