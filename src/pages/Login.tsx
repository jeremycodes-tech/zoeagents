import { SignIn } from '@clerk/clerk-react';
import { useNavigate } from 'react-router';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8f9ff] flex flex-col items-center justify-center p-4">
      {/* Back to home */}
      <button
        onClick={() => navigate('/')}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to home
      </button>

      {/* Clerk's drop-in Sign In — handles email, Google, magic links, 2FA etc */}
      <SignIn
        routing="hash"
        signUpUrl="/login"
        fallbackRedirectUrl="/dashboard"
        appearance={{
          variables: {
            colorPrimary: '#1e3a8a',
            colorBackground: '#ffffff',
            colorText: '#111827',
            colorInputBackground: '#f9fafb',
            colorInputText: '#111827',
            borderRadius: '0.75rem',
            fontFamily: "'Inter', sans-serif",
          },
          elements: {
            card: 'shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 rounded-3xl',
            headerTitle: 'text-2xl font-black text-gray-900',
            headerSubtitle: 'text-gray-500',
            socialButtonsBlockButton: 'border border-gray-200 hover:bg-gray-50 rounded-xl',
            formButtonPrimary: 'bg-[#1e3a8a] hover:bg-[#1e40af] text-white rounded-xl font-semibold',
            footerActionLink: 'text-[#1e3a8a] hover:text-[#1e40af] font-semibold',
          },
        }}
      />
    </div>
  );
}
