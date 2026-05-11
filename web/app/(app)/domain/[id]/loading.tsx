export default function Loading() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-3 animate-pulse">
        <div className="h-4 w-20 bg-gray-200 rounded-lg mb-5" />
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gray-200 rounded-xl" />
          <div className="space-y-2">
            <div className="h-3 w-16 bg-gray-200 rounded" />
            <div className="h-5 w-56 bg-gray-300 rounded" />
          </div>
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-20 bg-white rounded-2xl shadow-card" />
        ))}
      </div>
    </main>
  )
}
