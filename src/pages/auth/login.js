import { useState } from "react";
import { supabase } from "@/utils/supabase-client";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/router";
// import supabase from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [errorGoogle, setErrorGoogle] = useState("");
  const [loading, setLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const router = useRouter();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Invalid email address");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${location.origin}/auth/callback`,
        },
      });

      if (error) setError(error.message);
      else setIsLogin(true);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setErrorGoogle("");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${location.origin}/auth/callback`,
        },
      });

      if (error) console.error(error);
      setErrorGoogle("Magic link sent to your email!");
    } catch (error) {
      setErrorGoogle(error.message);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <>
      <div className="h-screen w-screen flex items-center justify-center">
        <div className="w-96 p-6 rounded-lg bg-white">
          <h1 className="text-2xl font-mono text-center font-bold mb-6 text-green-800">
            Speak Global
          </h1>
          {isLogin ? (
            <div className="p-5 flex rounded bg-green-200 items-center justify-center">
              <h5 className="text-green-700 font-sans font-semibold">
                Check your inbox for the login link.
              </h5>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <label className="block mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
              </label>
              <button
                type="submit"
                className="w-full bg-green-500 text-white p-2 rounded flex items-center justify-center"
              >
                {loading && <Loader2 className="animate-spin" />}
                Send Magic Link
              </button>
            </form>
          )}
          <div className="py-2 flex items-center justify-between gap-3">
            <span className="h-[1px] bg-slate-200 w-full"></span>
            <p className="text-center text-black">or</p>
            <span className="h-[1px] bg-slate-200 w-full"></span>
          </div>
          <button
            type="button"
            disabled={isGoogleLoading}
            onClick={handleGoogleLogin}
            className="w-full h-12 font-medium text-gray-700 bg-white rounded-lg border border-gray-200 shadow-sm transition-all hover:bg-gray-50 focus:outline-none flex items-center justify-center"
          >
            <svg className="mr-2 w-5 h-5" viewBox="0 0 24 24">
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
            Continue with Google
          </button>

          <p className="text-center mt-4 text-gray-400">
            Don&#39;t have an account?
            <button
              onClick={() => router.push("/auth/signup")}
              className="text-green-600 ml-1 hover:underline"
            >
              Sign Up
            </button>
          </p>

          {errorGoogle && (
            <p className="text-red-500 text-center">{errorGoogle}</p>
          )}
        </div>
      </div>
    </>
  );
}

// import { useState } from "react";
// import { useRouter } from "next/router";
// import { supabase } from "@/utils/supabase-client";
// import { Loader2 } from "lucide-react";

// export default function Auth() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [isLogin, setIsLogin] = useState(true);
//   const router = useRouter();

//   const handleEmailSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       if (isLogin) {
//         const { error } = await supabase.auth.signInWithPassword({
//           email,
//           password,
//         });
//         if (error) throw error;
//         router.push("/dashboard");
//       } else {
//         const { error } = await supabase.auth.signUp({
//           email,
//           password,
//         });
//         if (error) throw error;
//         setMessage("Check your email for confirmation!");
//       }
//     } catch (error) {
//       setMessage(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleMagicLink = async () => {
//     setLoading(true);
//     setMessage("");
//     try {
//       const { error } = await supabase.auth.signInWithOtp({
//         email,
//         options: {
//           emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard`,
//         },
//       });
//       if (error) throw error;
//       setMessage("Magic link sent to your email!");
//     } catch (error) {
//       setMessage(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleLogin = async () => {
//     setLoading(true);
//     try {
//       const { error } = await supabase.auth.signInWithOAuth({
//         provider: "google",
//       });
//       if (error) throw error;
//     } catch (error) {
//       setMessage(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-20 p-6 shadow-lg rounded-lg bg-white">
//       <h1 className="text-2xl font-bold mb-6">
//         {isLogin ? "Login" : "Sign Up"}
//       </h1>

//       <form onSubmit={handleEmailSubmit} className="space-y-4">
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           className="w-full p-2 border rounded"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required={!isLogin}
//           className="w-full p-2 border rounded"
//         />
//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white p-2 rounded flex items-center justify-center"
//         >
//           {loading ? (
//             <Loader2 className="animate-spin" />
//           ) : isLogin ? (
//             "Login"
//           ) : (
//             "Sign Up"
//           )}
//         </button>
//       </form>

//       <div className="mt-4 space-y-4">
//         <button
//           onClick={handleMagicLink}
//           className="w-full bg-purple-500 text-white p-2 rounded"
//         >
//           Send Magic Link
//         </button>

//         <button
//           onClick={handleGoogleLogin}
//           className="w-full h-12 font-medium text-gray-700 bg-white rounded-lg border border-gray-200 shadow-sm transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
//         >
//           {loading ? (
//             <Loader2 className="animate-spin" />
//           ) : (
//             <>
//               <svg className="mr-2 w-5 h-5" viewBox="0 0 24 24">
//                 <path
//                   fill="#4285F4"
//                   d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                 />
//                 <path
//                   fill="#34A853"
//                   d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                 />
//                 <path
//                   fill="#FBBC05"
//                   d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//                 />
//                 <path
//                   fill="#EA4335"
//                   d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                 />
//               </svg>
//               Continue with Google
//             </>
//           )}
//         </button>

//         <p className="text-center mt-4">
//           {isLogin ? "Don't have an account? " : "Already have an account? "}
//           <button
//             onClick={() => setIsLogin(!isLogin)}
//             className="text-blue-500 hover:underline"
//           >
//             {isLogin ? "Sign Up" : "Login"}
//           </button>
//         </p>

//         {message && <p className="text-red-500 text-center">{message}</p>}
//       </div>
//     </div>
//   );
// }
