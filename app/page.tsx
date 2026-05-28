export default function Home() {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', 'demo-token-for-scan')
  }

  return (
    <main>
      <h1>SlopFix Sandbox</h1>
      <p>This app intentionally has production-readiness gaps for scanner tests.</p>
    </main>
  )
}
