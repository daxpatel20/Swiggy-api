// ResetPassword.jsx  (was: ForgotPassword.jsx)
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();

  const handleResetRequest = (e) => {
    e.preventDefault();
    alert("Coming Soon");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#13131f] rounded-2xl p-8 border border-purple-900/20">
        <h1 className="text-2xl font-bold text-white mb-2">Reset Password</h1>
        <p className="text-gray-500 mb-8 text-sm">Enter your email to receive a reset link</p>
        <form onSubmit={handleResetRequest} className="space-y-4">
          <input type="email" placeholder="Email address" className="swiftInput" required />
          <button type="submit" className="swiftBtn">Send Reset Link</button>
        </form>
        <p onClick={() => navigate("/")} className="text-center text-purple-400 hover:text-purple-300 mt-6 cursor-pointer text-sm transition">
          ← Back to Sign In
        </p>
      </div>
    </div>
  );
}
