import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useAuth } from './AuthContext';
import logoImage from 'figma:asset/a17ea169ff80afbc2435f68352e2fd90512570f6.png';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'register';
}

export function LoginModal({ isOpen, onClose, initialTab = 'register' }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('123');
  const [password, setPassword] = useState('123');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, register } = useAuth();

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setShowEmailForm(false);
      setError('');
      // Keep default values for quick login
      if (initialTab === 'login') {
        setEmail('123');
        setPassword('123');
      } else {
        setEmail('');
        setPassword('');
      }
      setName('');
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (activeTab === 'login') {
        const success = await login(email, password);
        if (success) {
          onClose();
          setEmail('');
          setPassword('');
        } else {
          setError('Onjuiste e-mailadres of wachtwoord');
        }
      } else {
        // Register - only needs email
        if (!email.includes('@')) {
          setError('Vul een geldig e-mailadres in');
          setIsLoading(false);
          return;
        }

        // For registration, use email as name and generate a temporary password
        const success = await register(email, 'temp-password-' + Date.now(), email.split('@')[0]);
        if (success) {
          onClose();
          setEmail('');
          // Show success message (in real app, this would trigger verification email)
        } else {
          setError('Dit e-mailadres is al geregistreerd');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (tab: 'login' | 'register') => {
    setActiveTab(tab);
    setShowEmailForm(false);
    setError('');
    // Set default login credentials for quick testing
    if (tab === 'login') {
      setEmail('123');
      setPassword('123');
    } else {
      setEmail('');
      setPassword('');
    }
    setName('');
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');

    setTimeout(async () => {
      const mockGoogleUser = {
        email: 'gebruiker@gmail.com',
        name: 'Google Gebruiker'
      };

      const success = await register(
        mockGoogleUser.email,
        'google-oauth-' + Date.now(),
        mockGoogleUser.name
      );

      if (!success) {
        await login(mockGoogleUser.email, 'google-oauth-mock');
      }

      setIsLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-[#F5F1EC] z-50 flex flex-col overflow-y-auto" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif' }}>
      {/* Black Header with Logo */}
      <header className="bg-black text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between relative">
          {/* Back Arrow */}
          <button
            onClick={onClose}
            className="text-white hover:text-yellow-400 transition-colors p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Logo Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img src={logoImage} alt="Yamie's" className="h-10 md:h-12" />
          </div>
          
          {/* Spacer for layout balance */}
          <div className="w-10"></div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md my-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => handleTabChange('login')}
              className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                activeTab === 'login'
                  ? 'bg-white text-gray-800 shadow-md'
                  : 'bg-white/50 text-gray-600 hover:bg-white/70'
              }`}
            >
              Inloggen
            </button>
            <button
              onClick={() => handleTabChange('register')}
              className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                activeTab === 'register'
                  ? 'bg-[#D4A056] text-white shadow-md'
                  : 'bg-[#D4A056]/50 text-white hover:bg-[#D4A056]/70'
              }`}
            >
              Registreren
            </button>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            {!showEmailForm ? (
              // Initial View - Choice between Google and Email
              <>
                <h2 className="text-2xl font-bold text-[#D4A056] mb-2 text-center">
                  {activeTab === 'login' ? 'Log in op je account' : 'Maak je account aan'}
                </h2>
                <p className="text-gray-600 text-center mb-6">
                  Kies de snelste manier om te starten
                </p>

                {/* Google Button */}
                <Button
                  type="button"
                  variant="outline"
                  className="w-full mb-4 h-14 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold transition-all"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                >
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Doorgaan met Google
                </Button>

                {/* Email Button */}
                <Button
                  type="button"
                  className="w-full h-14 bg-[#D4A056] hover:bg-[#C19048] text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                  onClick={() => setShowEmailForm(true)}
                >
                  {activeTab === 'login' ? 'Inloggen met e-mail' : 'Account aanmaken met e-mail'}
                </Button>
              </>
            ) : (
              // Email Form View
              <>
                <button
                  onClick={() => setShowEmailForm(false)}
                  className="mb-4 text-gray-600 hover:text-gray-800 text-sm font-medium"
                >
                  ← Terug
                </button>

                <h2 className="text-2xl font-bold text-[#D4A056] mb-2">
                  {activeTab === 'login' ? 'Log in met e-mail' : 'Registreer met e-mail'}
                </h2>
                <p className="text-gray-600 mb-6">
                  Vul je gegevens in om {activeTab === 'login' ? 'in te loggen' : 'te registreren'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-semibold">{activeTab === 'login' ? 'Gebruikersnaam' : 'E-mailadres'}</Label>
                    <Input
                      id="email"
                      type={activeTab === 'login' ? 'text' : 'email'}
                      placeholder={activeTab === 'login' ? '123' : 'jouw@email.com'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>

                  {activeTab === 'login' && (
                    <div className="space-y-2">
                      <Label htmlFor="password" className="font-semibold">Wachtwoord</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="123"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-12"
                        required
                      />
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-12 bg-[#D4A056] hover:bg-[#C19048] text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                    disabled={isLoading}
                  >
                    {isLoading
                      ? 'Bezig...'
                      : activeTab === 'login'
                      ? 'Inloggen'
                      : 'Account aanmaken'}
                  </Button>

                  <p className="text-center text-sm text-gray-600">
                    {activeTab === 'login' ? (
                      <>
                        Nog geen account?{' '}
                        <button
                          type="button"
                          onClick={() => handleTabChange('register')}
                          className="text-[#D4A056] font-bold hover:underline"
                        >
                          Registreer nu
                        </button>
                      </>
                    ) : (
                      <>
                        Heb je al een account?{' '}
                        <button
                          type="button"
                          onClick={() => handleTabChange('login')}
                          className="text-[#D4A056] font-bold hover:underline"
                        >
                          Log in
                        </button>
                      </>
                    )}
                  </p>
                </form>
              </>
            )}
          </div>

          {/* Bottom Link (outside card) */}
          {!showEmailForm && (
            <p className="text-center text-sm text-gray-600 mt-6">
              {activeTab === 'login' ? (
                <>
                  Heb je nog geen account?{' '}
                  <button
                    type="button"
                    onClick={() => handleTabChange('register')}
                    className="text-[#D4A056] font-bold hover:underline"
                  >
                    Registreren
                  </button>
                </>
              ) : (
                <>
                  Heb je al een account?{' '}
                  <button
                    type="button"
                    onClick={() => handleTabChange('login')}
                    className="text-[#D4A056] font-bold hover:underline"
                  >
                    Inloggen
                  </button>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}