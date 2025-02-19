import { useEffect } from "react";
import { useRouter } from "next/router";
import { supabase } from "@/utils/supabase-client";
// import { supabase } from '../../lib/supabase-client'

// export default function Callback() {
//   const router = useRouter();

//   useEffect(() => {
//     supabase.auth.onAuthStateChange(async (event, session) => {
//       if (event === "SIGNED_IN") {
//         await fetch("/api/auth", {
//           method: "POST",
//           headers: new Headers({ "Content-Type": "application/json" }),
//           credentials: "same-origin",
//           body: JSON.stringify({ event, session }),
//         });
//         router.push("/dashboard");
//       }
//     });
//   }, []);

//   return (
//     <div className="flex items-center justify-center min-h-screen">
//       <div className="text-lg font-medium">Authenticating...</div>
//     </div>
//   );
// }


export default function Callback() {
  const router = useRouter()

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          try {
            // Send session to server to set cookies
            const response = await fetch('/api/auth', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ event, session }),
            })

            if (!response.ok) throw new Error('Session sync failed')

            // Handle OAuth redirection after successful sign-in
            router.replace('/dashboard')
          } catch (error) {
            console.error('Authentication error:', error)
            router.replace('/auth/login?error=authentication_failed')
          }
        }
      }
    )

    // Handle the OAuth callback
    const handleOAuthCallback = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (error || !data.session) {
        router.replace('/auth/login?error=session_retrieval_failed')
        return
      }

      // For direct token handling (magic link)
      if (window.location.hash.includes('access_token')) {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
        if (sessionError || !sessionData.session) {
          router.replace('/auth/login?error=token_processing_failed')
          return
        }
      }
    }

    handleOAuthCallback()

    return () => subscription?.unsubscribe()
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-lg font-medium">Authenticating...</div>
    </div>
  )
}
