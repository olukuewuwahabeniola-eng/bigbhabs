import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import './NotFoundPage.css'

function NotFoundPage() {
  usePageMeta({
    title: 'Page not found | BIGBHABS',
    description: 'The page you requested could not be found.',
  })

  return (
    <section className="not-found">
      <div className="container container--narrow">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lead">
          That route does not exist. Head back to the portfolio homepage or the
          project collection.
        </p>
        <div className="not-found__actions">
          <Link className="btn btn--primary" to="/">
            Back home
          </Link>
          <Link className="btn btn--ghost" to="/#projects">
            View projects
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage
