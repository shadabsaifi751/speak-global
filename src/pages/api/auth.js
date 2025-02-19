import { createPagesServerClient } from '@supabase/auth-helpers-nextjs'

// export default async function handler(req, res) {
//   const supabase = createPagesServerClient({ req, res })
  
//   if (req.method === 'POST') {
//     const { event, session } = req.body
//     await supabase.auth.setSession(session)
//     return res.status(200).json({ success: true })
//   }
  
//   return res.status(405).json({ error: 'Method not allowed' })
// }


export default async function handler(req, res) {
  const supabase = createPagesServerClient({ req, res });

  if (req.method === "POST") {
    try {
      const { session } = req.body;
      await supabase.auth.setSession(session);
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ error: "Session synchronization failed" });
    }
  }

  // Handle OAuth callback from query parameters
  if (req.method === "GET") {
    const { code } = req.query;
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(
        String(code)
      );
      if (error) return res.redirect("/auth/login?error=invalid_code");
      return res.redirect("/dashboard");
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
