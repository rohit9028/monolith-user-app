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
    if (!credentialResponse?.credential) {
      toast.error("Google authentication failed. No token received.");
      return;
    }

    setLoading(true);
    try {
      const result = await googleLogin({
        credential: credentialResponse.credential,
      });

      if (result.meta.requestStatus === "fulfilled") {
        toast.success("Signed in with Google successfully!");
        navigate(location.state?.from?.pathname || "/");
      } else {
        toast.error(result.payload || "Google sign in failed");
      }
    } catch (err) {
      toast.error(err?.message || "Google sign in error");
    } finally {
      setLoading(false);
    }
  };

  const handleError = () => {
    toast.error("Google sign in was cancelled or failed");
  };

  const handlePlaceholderClick = () => {
    toast.error(
      "Google Client ID is not configured yet. Please set VITE_GOOGLE_CLIENT_ID in your .env file."
    );
  };

  return (
    <div className="w-full my-4">
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
        <span className="flex-shrink mx-4 text-xs uppercase tracking-wider text-muted font-medium">
          Or
        </span>
        <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
      </div>

      <div className="mt-3 flex justify-center w-full">
        {isPlaceholderKey ? (
          <button
            type="button"
            onClick={handlePlaceholderClick}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition duration-150 ease-in-out cursor-pointer"
          >
            <FcGoogle className="text-xl flex-shrink-0" />
            <span>{buttonText}</span>
          </button>
        ) : (
          <div className="w-full flex justify-center relative">
            {loading && (
              <div className="absolute inset-0 bg-white/70 dark:bg-gray-800/70 z-10 flex items-center justify-center rounded-lg">
                <span className="text-xs font-semibold text-accent animate-pulse">
                  Verifying with Google...
                </span>
              </div>
            )}
            <div className="w-full flex justify-center [&>div]:w-full">
              <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                useOneTap={false}
                theme="outline"
                shape="rectangular"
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
