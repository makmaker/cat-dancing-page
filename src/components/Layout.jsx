export default function Layout({ children }) {
  return (
    <main className="page">
      <header>
        <h1>춤추는 고양이</h1>
        <p>고양이를 누르면 멈추고, 다시 누르면 춤을 춰요.</p>
      </header>
      {children}
    </main>
  )
}
