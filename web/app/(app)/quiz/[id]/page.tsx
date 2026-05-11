export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <div>Quiz {id}</div>
}
