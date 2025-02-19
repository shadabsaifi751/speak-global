// import { useState } from "react";
// import { useRouter } from "next/router";
// import { supabase } from "@/utils/supabase-client";
// import { Loader2 } from "lucide-react";

// const AuthPage = () => {
//   const router = useRouter();
//   const [userInfo, setUserInfo] = useState({
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [loadingSignup, setLoadingSignup] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [isLogin, setIsLogin] = useState(false);

//   const isValidEmail = (email) => {
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); // Email regex validation
//   };

//   const validate = () => {
//     let newErrors = {};

//     if (!userInfo.email.trim()) {
//       newErrors.email = "Email is required.";
//     } else if (!isValidEmail(userInfo.email)) {
//       newErrors.email = "Enter a valid email address.";
//     }

//     if (!userInfo.password.trim()) {
//       newErrors.password = "Password is required.";
//     } else if (userInfo.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters.";
//     }

//     if (userInfo.confirmPassword !== userInfo.password) {
//       newErrors.confirmPassword = "Passwords do not match.";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setLoadingSignup(true);
//     try {
//       const { error } = await supabase.auth.signUp({
//         email: userInfo.email,
//         password: userInfo.password,
//       });

//       if (error) {
//         throw new Error(error.message);
//       }
//       setIsLogin(true)
//       setSuccessMessage("Signup successful! Please verify your account.");
//       setTimeout(() => router.push("/auth/login"), 3000);
//     } catch (error) {
//       setErrors({ global: error.message });
//     } finally {
//       setLoadingSignup(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setUserInfo((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleGoogleLogin = async () => {
//     setLoading(true);
//     // setError("");
//     try {
//       const { error } = await supabase.auth.signInWithOAuth({
//         provider: "google",
//         options: {
//           redirectTo: `${location.origin}/auth/callback`,
//         },
//       });

//       if (error) console.error(error);
//       // setError("Magic link sent to your email!");
//     } catch (error) {
//       // setError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <div className="h-screen w-screen flex items-center justify-center">
//         <div className="w-96 p-6 rounded-lg bg-white">
//           <h1 className="text-2xl font-mono text-center font-bold mb-6 text-green-800">
//             Speak Global
//           </h1>
//           {isLogin ? (
//             <div className="p-5 flex rounded bg-green-200 items-center justify-center">
//               <h5 className="text-green-700 font-sans font-semibold">
//                 Check your inbox for the login link.
//               </h5>
//             </div>
//           ) : (
//             <form onSubmit={handleSignUp} className="space-y-4">
//               <label className="block mb-4">
//                 <input
//                   type="text"
//                   name="email"
//                   value={userInfo.email}
//                   placeholder="Email"
//                   className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
//                   onChange={handleChange}
//                 />
//                 {errors.email && (
//                   <p className="text-red-500 text-sm">{errors.email}</p>
//                 )}
//               </label>
//               <label className="block mb-4">
//                 <input
//                   type="password"
//                   name="password"
//                   value={userInfo.password}
//                   placeholder="Password"
//                   className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
//                   onChange={handleChange}
//                 />
//                 {errors.password && (
//                   <p className="text-red-500 text-sm">{errors.password}</p>
//                 )}
//               </label>
//               <label className="block mb-4">
//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={userInfo.confirmPassword}
//                   placeholder="Confirm Password"
//                   className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
//                   onChange={handleChange}
//                 />
//                 {errors.confirmPassword && (
//                   <p className="text-red-500 text-sm">
//                     {errors.confirmPassword}
//                   </p>
//                 )}
//               </label>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-green-500 text-white p-2 rounded flex items-center justify-center"
//               >
//                 {loading && <Loader2 className="animate-spin" />}
//                 Sign Up
//               </button>
//             </form>
//           )}
//           <div className="py-2 flex items-center justify-between gap-3">
//             <span className="h-[1px] bg-slate-200 w-full"></span>
//             <p className="text-center text-black">or</p>
//             <span className="h-[1px] bg-slate-200 w-full"></span>
//           </div>
//           <button
//             type="button"
//             disabled={loading}
//             onClick={handleGoogleLogin}
//             className="w-full h-12 font-medium text-gray-700 bg-white rounded-lg border border-gray-200 shadow-sm transition-all hover:bg-gray-50 focus:outline-none flex items-center justify-center"
//           >
//             {loading ? (
//               <Loader2 className="animate-spin" />
//             ) : (
//               <>
//                 <svg className="mr-2 w-5 h-5" viewBox="0 0 24 24">
//                   <path
//                     fill="#4285F4"
//                     d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                   />
//                   <path
//                     fill="#34A853"
//                     d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                   />
//                   <path
//                     fill="#FBBC05"
//                     d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//                   />
//                   <path
//                     fill="#EA4335"
//                     d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                   />
//                 </svg>
//                 Continue with Google
//               </>
//             )}
//           </button>
//           <p className="text-center mt-4 text-gray-400">
//             Already have an account?
//             <button
//               onClick={() => router.push("/auth/login")}
//               className="text-green-600 hover:underline ml-1"
//             >
//               Login
//             </button>
//           </p>

//           {/* {errors.global && (
//             <p className="text-red-500 text-sm">{errors.global}</p>
//           )}{" "} */}
//         </div>
//       </div>
//     </>
//   );
// };

// export default AuthPage;

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { supabase } from "@/utils/supabase-client";
import { Loader2 } from "lucide-react";

const SignUpPage = () => {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loadingSignup, setLoadingSignup] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSignedUp, setIsSignedUp] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) router.push("/dashboard");
    };
    checkSession();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validate = () => {
    let newErrors = {};

    if (!userInfo.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!isValidEmail(userInfo.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!userInfo.password.trim()) {
      newErrors.password = "Password is required.";
    } else if (userInfo.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!userInfo.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (userInfo.confirmPassword !== userInfo.password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoadingSignup(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: userInfo.email,
        password: userInfo.password,
        options: {
          emailRedirectTo: `${location.origin}/dashboard`,
        },
      });

      if (error) throw error;

      setIsSignedUp(true);
      setSuccessMessage("Verification email sent! Please check your inbox.");
      setTimeout(() => router.push("/auth/login"), 3000);
    } catch (error) {
      setErrors({ global: error.message });
    } finally {
      setLoadingSignup(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoadingGoogle(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${location.origin}/auth/callback`,
        },
      });

      if (error) throw error;
    } catch (error) {
      setErrors({ global: error.message });
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className="w-96 p-6 rounded-lg bg-white">
        <h1 className="text-2xl font-mono text-center font-bold mb-6 text-green-800">
          Speak Global
        </h1>
        {isSignedUp ? (
          <div className="p-5 rounded bg-green-100">
            <h5 className="text-green-700">{successMessage}</h5>
          </div>
        ) : (
          <form onSubmit={handleSignUp} className="space-y-4">
            <label className="block mb-4">
              <input
                type="text"
                name="email"
                value={userInfo.email}
                placeholder="Email"
                className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </label>
            <label className="block mb-4">
              <input
                type="password"
                name="password"
                value={userInfo.password}
                placeholder="Password"
                className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
                onChange={handleChange}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </label>
            <label className="block mb-4">
              <input
                type="password"
                name="confirmPassword"
                value={userInfo.confirmPassword}
                placeholder="Confirm Password"
                className="w-full p-2 bg-slate-200 text-black focus:outline-none border rounded"
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
              )}
            </label>
            <button
              type="submit"
              disabled={loadingSignup}
              className="w-full bg-green-500 text-white p-2 rounded flex items-center justify-center"
            >
              {loadingSignup && <Loader2 className="animate-spin" />}
              Sign Up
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
          disabled={loadingGoogle}
          onClick={handleGoogleLogin}
          className="w-full h-12 font-medium text-gray-700 bg-white rounded-lg border border-gray-200 shadow-sm transition-all hover:bg-gray-50 focus:outline-none flex items-center justify-center"
        >
          {loadingGoogle ? (
            <Loader2 className="animate-spin" />
          ) : (
            <>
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
            </>
          )}
        </button>
        <p className="text-center mt-4 text-gray-400">
          Already have an account?
          <button
            onClick={() => router.push("/auth/login")}
            className="text-green-600 hover:underline ml-1"
          >
            Login
          </button>
        </p>

        {errors.global && (
          <div className="p-3 mb-4 text-red-700 bg-red-100 rounded">
            {errors.global}
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUpPage