export function NotFoundPage() {
  return (
    <section className="empty-state not-found">
      <span className="empty-icon">404</span>
      <h1>Такой страницы нет</h1>
      <p>Похоже, ссылка ведёт в пустой блокнот.</p>
      <a className="text-link" href="/">Вернуться на главную</a>
    </section>
  )
}
