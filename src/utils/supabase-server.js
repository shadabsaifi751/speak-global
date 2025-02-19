// utils/supabase-server.js
import { createPagesServerClient } from '@supabase/auth-helpers-nextjs'

export const createServerClient = (context) => {
  return createPagesServerClient(context)
}