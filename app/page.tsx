export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-24">
      <h1 className="text-5xl font-bold text-red-600 mb-4">KINO NIGHT</h1>
      <p className="text-xl text-gray-400">Secure. Encrypted. Private.</p>
      <div className="mt-8 border border-gray-700 p-4 rounded bg-gray-900">
        <p className="text-sm text-green-500">System Status: ONLINE</p>
      </div>
    </main>
  )
}