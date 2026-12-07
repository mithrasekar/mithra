import { useEffect, useState } from 'react'
import api from './services/api'

function App() {
  const [status, setStatus] = useState({ state: 'loading' })

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setStatus({ state: 'ok', data: res.data }))
      .catch((err) => setStatus({ state: 'error', message: err.message }))
  }, [])

  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow p-8 text-center">
        <h1 className="text-3xl font-bold text-amber-800">Shri Durga Kadalai Mittai</h1>
        <p className="mt-2 text-amber-700">Traditional Tamil sweets</p>

        <div className="mt-6 text-sm">
          {status.state === 'loading' && <p className="text-gray-500">Checking backend…</p>}
          {status.state === 'ok' && (
            <p className="text-green-700">
              Backend connected ✓ <br />
              Database: {status.data.database}
            </p>
          )}
          {status.state === 'error' && (
            <p className="text-red-600">Backend not reachable: {status.message}</p>
          )}
        </div>
      </div>
    </main>
  )
}

export default App
