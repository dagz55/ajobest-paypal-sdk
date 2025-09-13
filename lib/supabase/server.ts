import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

/**
 * Especially important if using Fluid compute: Don't put this client in a
 * global variable. Always create a new client within each function when using
 * it.
 */
export async function createClient() {
  console.log("[v0] Creating Supabase client...")
  const cookieStore = await cookies()

  console.log("[v0] Checking environment variables:")
  console.log("[v0] SUPABASE_URL exists:", !!process.env.SUPABASE_URL)
  console.log("[v0] NEXT_PUBLIC_SUPABASE_URL exists:", !!process.env.NEXT_PUBLIC_SUPABASE_URL)
  console.log("[v0] SUPABASE_ANON_KEY exists:", !!process.env.SUPABASE_ANON_KEY)
  console.log("[v0] NEXT_PUBLIC_SUPABASE_ANON_KEY exists:", !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL

  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  console.log("[v0] Using Supabase URL:", supabaseUrl?.substring(0, 30) + "...")
  console.log("[v0] Using Anon Key:", supabaseAnonKey?.substring(0, 30) + "...")

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("[v0] Missing Supabase environment variables")
    console.error(
      "[v0] Available env vars:",
      Object.keys(process.env).filter((key) => key.includes("SUPABASE")),
    )
    throw new Error("Missing Supabase environment variables")
  }

  console.log("[v0] Creating Supabase server client...")
  const client = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // The "setAll" method was called from a Server Component.
          // This can be ignored if you have middleware refreshing
          // user sessions.
        }
      },
    },
  })

  console.log("[v0] Supabase client created successfully")
  return client
}
