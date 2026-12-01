import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router-dom"

import { login } from "../store/userStore"

function Login() {
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const success = login(username)

    if (!success) {
      setError("Invalid or inactive user.")
      return
    }

    setError("")
    navigate("/dashboard")
  }

  return (
    <main className="min-h-screen bg-[var(--color-black)] px-6 py-16">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 shadow-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Divine Academy
          </p>

          <h1 className="mt-3 text-3xl font-bold text-white">
            Sign In
          </h1>

          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Sign in to access the academy management system.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm text-[var(--color-muted)]">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                placeholder="Enter username"
                className="w-full rounded-xl border border-[var(--color-border)] bg-black px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </div>

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--color-gold)] px-5 py-3 font-semibold text-black transition hover:opacity-90"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Login

