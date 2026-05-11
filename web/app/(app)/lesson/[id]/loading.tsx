export default function Loading() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-2xl mx-auto px-4 py-6 animate-pulse">
        <div className="flex justify-between mb-5">
          <div className="h-4 w-24 bg-gray-200 rounded-lg" />
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-4 h-4 bg-gray-200 rounded-full" />
            ))}
          </div>
        </div>
        <div className="h-7 w-3/4 bg-gray-300 rounded-lg mb-2" />
        <div className="h-3 w-32 bg-gray-200 rounded mb-6" />
        <div className="space-y-4">
          <div className="h-20 bg-white rounded-xl shadow-card" />
          <div className="h-12 bg-blue-50 rounded-xl border-l-4 border-primary" />
          <div className="h-32 bg-gray-900 rounded-xl" />
          <div className="h-16 bg-white rounded-xl shadow-card" />
          <div className="h-12 bg-amber-50 rounded-xl border-l-4 border-accent" />
        </div>
        <div className="h-14 bg-primary/20 rounded-xl mt-8" />
      </div>
    </main>
  )
}
