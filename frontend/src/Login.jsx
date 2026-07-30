import { useState } from 'react'

function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const url = isSignup 
      ? 'https://expense-tracker-backend-dh28.onrender.com/api/signup' 
      : 'https://expense-tracker-backend-dh28.onrender.com/api/login'

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()

    if (!res.ok) {
      setError(data.error)
      return
    }

    if (isSignup) {
      setIsSignup(false)
      setError('Signup successful! Please login.')
    } else {
      localStorage.setItem('token', data.token)
      onLogin()
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          {isSignup ? 'Sign up to start tracking' : 'Login to your account'}
        </p>

        {error && (
          <div className="mb-4 text-sm text-rose-600 bg-rose-50 px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className="border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-3 font-medium transition mt-2"
          >
            {isSignup ? 'Signup' : 'Login'}
          </button>
        </form>

        <p 
          onClick={() => setIsSignup(!isSignup)} 
          className="text-center text-sm text-indigo-600 mt-4 cursor-pointer hover:underline"
        >
          {isSignup ? 'Already have an account? Login' : "Don't have an account? Signup"}
        </p>
      </div>
    </div>
  )
}

export default Login