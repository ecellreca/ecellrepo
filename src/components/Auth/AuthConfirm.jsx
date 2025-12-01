import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import Background from "../Background";

function AuthConfirm() {
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Verifying your email...");
  const navigate = useNavigate();

  useEffect(() => {
    const handleEmailVerification = async () => {
      try {
        // Supabase can send tokens either in hash fragments (#) or query parameters (?)
        // Check both locations
        const hashParams = new URLSearchParams(window.location.hash.substring(1));
        const queryParams = new URLSearchParams(window.location.search);
        
        // Try hash first, then query parameters
        let accessToken = hashParams.get("access_token");
        let refreshToken = hashParams.get("refresh_token");
        let type = hashParams.get("type");
        
        if (!accessToken || !refreshToken) {
          accessToken = queryParams.get("access_token");
          refreshToken = queryParams.get("refresh_token");
          type = queryParams.get("type");
        }

        // If we have tokens, Supabase has already verified
        if (accessToken && refreshToken) {
          // Set the session with the tokens
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) {
            throw error;
          }

          if (data.session) {
            setStatus("success");
            setMessage("Email verified successfully! Redirecting to login...");
            // Clear the URL hash/query to prevent issues
            window.history.replaceState({}, document.title, window.location.pathname);
            // Redirect to login after 2 seconds
            setTimeout(() => {
              navigate("/login");
            }, 2000);
          }
        } else {
          // Try to get the session (in case it was already verified)
          const { data: { session } } = await supabase.auth.getSession();
          if (session) {
            setStatus("success");
            setMessage("Email already verified! Redirecting to login...");
            setTimeout(() => {
              navigate("/login");
            }, 2000);
          } else {
            // Also try to verify using the URL directly (Supabase might handle it)
            const { data: { user }, error: verifyError } = await supabase.auth.getUser();
            if (user && user.email_confirmed_at) {
              setStatus("success");
              setMessage("Email already verified! Redirecting to login...");
              setTimeout(() => {
                navigate("/login");
              }, 2000);
            } else {
              setStatus("error");
              setMessage("Invalid verification link. The link may have expired or already been used. Please try signing up again.");
            }
          }
        }
      } catch (error) {
        console.error("Verification error:", error);
        setStatus("error");
        setMessage(error.message || "Verification failed. Please try again.");
      }
    };

    handleEmailVerification();
  }, [navigate]);

  return (
    <>
      <Background />
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-10 w-full max-w-2xl shadow-2xl text-white text-center">
          {status === "verifying" && (
            <>
              <div className="flex justify-center mb-4">
                <svg className="animate-spin h-12 w-12 text-yellow-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-2">Verifying Email</h1>
              <p className="text-white/70">{message}</p>
            </>
          )}

          {status === "success" && (
            <>
              <div className="flex justify-center mb-4">
                <svg className="h-16 w-16 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-2 text-green-400">Email Verified!</h1>
              <p className="text-white/70">{message}</p>
            </>
          )}

          {status === "error" && (
            <>
              <div className="flex justify-center mb-4">
                <svg className="h-16 w-16 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-2 text-red-400">Verification Failed</h1>
              <p className="text-white/70 mb-4">{message}</p>
              <button
                onClick={() => navigate("/signup")}
                className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-2 px-6 rounded-xl transition-all duration-300"
              >
                Try Again
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default AuthConfirm;
