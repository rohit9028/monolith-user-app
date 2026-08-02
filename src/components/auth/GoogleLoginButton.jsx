import { useState } from "react";
import { GoogleLogin, useGoogleLogin } from "@react-oauth/google";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { FcGoogle } from "react-icons/fc";

const GoogleLoginButton = ({ buttonText = "Continue with Google" }) => {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  const clientId =
    import.meta.env.VITE_GOOGLE_CLIENT_ID || "147589284263-ka3ccnags5tl0u76vhonu1489ocersda.apps.googleusercontent.com";
  
  const isPlaceholderKey = !clientId || clientId.includes("your_google_client_id");

  const handleSuccess = async (credentialResponse) => {
    const token = credentialResponse?.credential || credentialResponse?.access_token;
    if (!token) {
      toast.error("Google authentication failed. No token received.");
      return;
    }

    setLoading(true);
    try {
      const result = await googleLogin({
        credential: token,
        idToken: token,
      });

      if (result.meta.requestStatus === "fulfilled") {
        toast.success("Signed in with Google successfully!");
        navigate(location.state?.from?.pathname || "/");
      } else {
        toast.error(result.payload || "Google authentication failed on server");
      }
    } catch (err) {
      toast.error(err?.message || "Google sign in error");
    } finally {
      setLoading(false);
    }
  };

  const handleError = () => {
    toast.error("Google login cancelled or origin not authorized.");
  };

  // Custom click trigger for native mobile webview / fallback button
  const triggerCustomLogin = useGoogleLogin({
    onSuccess: handleSuccess,
    onError: handleError,
  });

  return (
    <div className="w-full my-4">
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-white/10"></div>
        <span className="flex-shrink mx-4 text-xs uppercase tracking-wider text-slate-400 font-medium">
          Or
        </span>
        <div className="flex-grow border-t border-white/10"></div>
      </div>

      <div className="mt-3 flex flex-col items-center justify-center w-full gap-3">
        {isPlaceholderKey ? (
          <button
            type="button"
            onClick={() => toast.error("Google login disabled: Client ID missing.")}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-white/10 rounded-xl shadow-md bg-[#121326] text-sm font-semibold text-white hover:bg-white/5 transition duration-150 ease-in-out cursor-pointer"
          >
            <FcGoogle className="text-xl flex-shrink-0" />
            <span>{buttonText}</span>
          </button>
        ) : (
          <div className="w-full flex flex-col justify-center relative">
            {loading && (
              <div className="absolute inset-0 bg-[#121326]/95 z-20 flex items-center justify-center rounded-xl border border-pink-500/30">
                <span className="text-xs font-semibold text-[#ec4899] animate-pulse flex items-center gap-2">
                  <FcGoogle className="animate-spin text-lg" /> Verifying with Google...
                </span>
              </div>
            )}
            
            {/* Native / Custom Styled Google Button */}
            <button
              type="button"
              onClick={() => triggerCustomLogin()}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-white/10 rounded-xl shadow-md bg-[#121326] hover:bg-white/10 text-sm font-semibold text-white transition duration-150 ease-in-out cursor-pointer active:scale-[0.99]"
            >
              <FcGoogle className="text-xl flex-shrink-0" />
              <span>{buttonText}</span>
            </button>

            {/* Standard Google Component (Hidden overlay for browser popup fallback) */}
            <div className="hidden">
              <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                useOneTap={false}
                theme="filled_blue"
                shape="pill"
                size="large"
                width="100%"
                text="continue_with"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleLoginButton;
