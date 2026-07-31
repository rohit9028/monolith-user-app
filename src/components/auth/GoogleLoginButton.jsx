import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { FcGoogle } from "react-icons/fc";

const GoogleLoginButton = ({ buttonText = "Continue with Google" }) => {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const isPlaceholderKey =
    !clientId || clientId.includes("your_google_client_id");

  const handleSuccess = async (credentialResponse) => {
    const token = credentialResponse?.credential;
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
    toast.error("Google login failed. Ensure domain is allowed in Google Cloud Console.");
  };

  const handlePlaceholderClick = () => {
    toast.error(
      "Google Client ID is not configured yet. Set VITE_GOOGLE_CLIENT_ID in .env file."
    );
  };

  return (
    <div className="w-full my-4">
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-slate-700"></div>
        <span className="flex-shrink mx-4 text-xs uppercase tracking-wider text-slate-400 font-medium">
          Or
        </span>
        <div className="flex-grow border-t border-slate-700"></div>
      </div>

      <div className="mt-3 flex justify-center w-full">
        {isPlaceholderKey ? (
          <button
            type="button"
            onClick={handlePlaceholderClick}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-white/10 rounded-xl shadow-sm bg-[#121326] text-sm font-semibold text-slate-200 hover:bg-white/5 transition duration-150 ease-in-out cursor-pointer"
          >
            <FcGoogle className="text-xl flex-shrink-0" />
            <span>{buttonText}</span>
          </button>
        ) : (
          <div className="w-full flex justify-center relative">
            {loading && (
              <div className="absolute inset-0 bg-[#121326]/90 z-10 flex items-center justify-center rounded-xl">
                <span className="text-xs font-semibold text-[#ec4899] animate-pulse">
                  Verifying with Google...
                </span>
              </div>
            )}
            <div className="w-full flex justify-center [&>div]:w-full">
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
