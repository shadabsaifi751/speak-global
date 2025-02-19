import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { supabase } from "@/utils/supabase-client";
import { createPagesServerClient } from "@supabase/auth-helpers-nextjs";

export default function Dashboard({ user }) {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) router.push("/auth/login");
  };

  if (!user) return <div className="p-10 h-screen w-screen">Loading...</div>;

  return (
    <div className="p-10 h-screen w-screen flex items-center justify-center flex-col">
      <h1 className="text-2xl">Welcome <span className="text-green-500">{user.email}</span></h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 mt-4 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export async function getServerSideProps(context) {
  // Create server client with proper cookie handling
  const supabase = createPagesServerClient(context);

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return {
      redirect: {
        destination: "/auth/login",
        permanent: false,
      },
    };
  }

  return {
    props: {
      user: session.user,
    },
  };
}
