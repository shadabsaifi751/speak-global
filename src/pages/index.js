import LogoutButton from '@/common/LogoutButton'
import { getSupabaseServerClient } from '@/utils/supabase-client'

export default function Dashboard({ user }) {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Welcome {user.email}</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <LogoutButton/>
      </div>
    </div>
  )
}

export async function getServerSideProps(context) {
  const supabase = getSupabaseServerClient(context)
  const { data: { session }} = await supabase.auth.getSession()

  if (!session) {
    return {
      redirect: {
        destination: '/auth/login',
        permanent: false,
      },
    }
  }

  return {
    props: {
      user: session.user
    },
  }
}