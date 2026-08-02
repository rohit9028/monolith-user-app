import { useEffect, useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { FcGoogle } from "react-icons/fc";
import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";
import { App } from "@capacitor/app";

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

  const handleError = (errorResponse) => {
    console.error("Google OAuth error:", errorResponse);
    toast.error("Google login cancelled or origin not authorized.");
  };

  // Google OAuth Token Client (Web Browser Flow)
  const triggerCustomLogin = useGoogleLogin({
    onSuccess: handleSuccess,
    onError: handleError,
  });

  // Listener for In-App Browser URL redirects on native Android/iOS
  useEffect(() => {
    let appUrlListener;

    if (Capacitor.isNativePlatform()) {
      appUrlListener = App.addListener("appUrlOpen", async (data) => {
        const url = data?.url;
        if (url && (url.includes("id_token=") || url.includes("access_token="))) {
          await Browser.close().catch(() => {});
          const hashIndex = url.indexOf("#");
          const searchIndex = url.indexOf("?");
          const tokenString =
            hashIndex !== -1 ? url.substring(hashIndex + 1) : url.substring(searchIndex + 1);
          const params = new URLSearchParams(tokenString);
          const token = params.get("id_token") || params.get("access_token");
          if (token) {
            handleSuccess({ credential: token });
          }
        }
      });
    } else {
      const hash = window.location.hash || window.location.search;
      if (hash && (hash.includes("id_token=") || hash.includes("access_token="))) {
        const cleanHash = hash.startsWith("#") ? hash.substring(1) : hash.startsWith("?") ? hash.substring(1) : hash;
        const params = new URLSearchParams(cleanHash);
        const token = params.get("id_token") || params.get("access_token");
        if (token) {
          window.history.replaceState(null, "", window.location.pathname);
          handleSuccess({ credential: token });
        }
      }
    }

    return () => {
      if (appUrlListener) {
        appUrlListener.remove();
      }
    };
  }, []);

  const handleButtonClick = async () => {
    if (Capacitor.isNativePlatform()) {
      const redirectUri = "https://localhost/login";
      const nonce = Math.random().toString(36).substring(2);
      const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
        clientId
      )}&redirect_uri=${encodeURIComponent(
        redirectUri
      )}&response_type=id_token&scope=openid%20email%20profile&nonce=${nonce}`;

      try {
        await Browser.open({ url: googleAuthUrl });
      } catch (err) {
        console.error("Browser.open error:", err);
        triggerCustomLogin();
      }
    } else {
      triggerCustomLogin();
    }
  };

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
          <div className="w-full flex flex-col justify-center items-center relative rounded-xl">
            {loading && (
              <div className="absolute inset-0 bg-[#121326]/95 z-30 flex items-center justify-center rounded-xl border border-pink-500/30">
                <span className="text-xs font-semibold text-[#ec4899] animate-pulse flex items-center gap-2">
                  <FcGoogle className="animate-spin text-lg" /> Verifying with Google...
                </span>
              </div>
            )}
            
            <button
              type="button"
              onClick={handleButtonClick}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3.5 border border-white/10 rounded-xl shadow-lg bg-[#121326] hover:bg-white/10 active:bg-white/20 text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98] cursor-pointer"
            >
              <FcGoogle className="text-xl flex-shrink-0" />
              <span>{buttonText}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleLoginButton;
