// import { supabase } from '../utils/supabase-client'

import { supabase } from "@/utils/supabase-client"

export default function LogoutButton() {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    
    if (!error) {
      // Clear client-side cookies
      document.cookie = 'sb-access-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT'
      document.cookie = 'sb-refresh-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT'
      
      // Redirect to login
      window.location.href = '/login'
    }
  }

  return (
    <button 
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
    >
      Logout
    </button>
  )
}