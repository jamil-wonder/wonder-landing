import { useEffect, useRef, useState } from "react";
import {
  GoogleLogin,
  GoogleOAuthProvider,
  type CredentialResponse,
} from "@react-oauth/google";
import { Loader2 } from "lucide-react";
import {
  googleLoginToWonder,
  type AuthTokenResponse,
} from "@/lib/wonderApi";

type GoogleAuthButtonProps = {
  onAuthenticated: (auth: AuthTokenResponse) => void | Promise<void>;
  onError: (message: string) => void;
};

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

export function GoogleAuthButton({
  onAuthenticated,
  onError,
}: GoogleAuthButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [buttonWidth, setButtonWidth] = useState(260);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateWidth = () => {
      setButtonWidth(Math.max(220, Math.min(400, Math.floor(container.clientWidth))));
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleSuccess = async (response: CredentialResponse) => {
    if (!response.credential) {
      onError("Google did not return a valid sign-in credential.");
      return;
    }

    setIsProcessing(true);
    try {
      const auth = await googleLoginToWonder(response.credential);
      await onAuthenticated(auth);
    } catch (error) {
      onError(
        error instanceof Error ? error.message : "Google authentication failed.",
      );
      setIsProcessing(false);
    }
  };

  if (!GOOGLE_CLIENT_ID) {
    return (
      <button
        type="button"
        disabled
        className="flex w-full items-center justify-center rounded-sm border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-400"
      >
        Google sign-in is not configured
      </button>
    );
  }

  if (isProcessing) {
    return (
      <div className="flex w-full items-center justify-center gap-2 rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
        <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
        Connecting your Google account
      </div>
    );
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div
        ref={containerRef}
        className="flex min-h-11 w-full items-center justify-center overflow-hidden rounded-sm"
      >
        <GoogleLogin
          onSuccess={(response) => void handleSuccess(response)}
          onError={() => onError("Google sign-in was cancelled or failed.")}
          theme="outline"
          size="large"
          shape="rectangular"
          text="continue_with"
          width={String(buttonWidth)}
          useOneTap={false}
        />
      </div>
    </GoogleOAuthProvider>
  );
}
