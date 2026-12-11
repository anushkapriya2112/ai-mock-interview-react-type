import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader } from "lucide-react";
import { useAuth } from "@/auth/auth-provider";
import { supabase } from "@/lib/supabase";

export const ProfileContainer = ({ isMobile = false }: { isMobile?: boolean }) => {
  const { user, isSignedIn, isLoaded } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState("");

  const signOut = async () => {
    if (!supabase) return;

    setIsSigningOut(true);
    setError("");

    const { error: signOutError } = await supabase.auth.signOut();

    setIsSigningOut(false);

    if (signOutError) {
      setError(signOutError.message);
    }
  };

  if (!isLoaded) {
    return (
      <div role="status" aria-label="Loading account">
        <Loader className="h-4 w-4 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className={isMobile ? "flex flex-col items-start gap-4" : "flex items-center gap-3"}>
        <Link className="text-sm font-medium" to="/signin">
          Sign in
        </Link>
        <Link
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
          to="/signup"
        >
          Get started
        </Link>
      </div>
    );
  }

  const name = user?.user_metadata?.full_name ?? user?.email ?? "Account";

  return (
    <div className={isMobile ? "flex flex-col items-start gap-4" : "flex items-center gap-3"}>
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 font-medium"
        aria-label={`Signed in as ${name}`}
      >
        {name.charAt(0).toUpperCase()}
      </span>

      <button
        className="text-sm font-medium underline disabled:opacity-50"
        type="button"
        onClick={signOut}
        disabled={isSigningOut}
      >
        {isSigningOut ? "Signing out…" : "Sign out"}
      </button>

      {error && (
        <span className="sr-only" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
