export default function Loading() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4 animate-pulse">
        <div className="h-20 bg-white rounded-2xl shadow-card" />
        <div className="h-6 w-32 bg-gray-200 rounded-lg mt-6" />
        <div className="h-4 w-48 bg-gray-100 rounded-lg" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-24 bg-white rounded-2xl shadow-card" />
        ))}
      </div>
    </main>
  )
}
