import { Link } from 'react-router-dom'

interface Props {
  title: string
  text: string
  linkTo: string
  linkText: string
}

export function EmptyState({ title, text, linkTo, linkText }: Props) {
  return (
    <section className="empty">
      <h1>{title}</h1>
      <p>{text}</p>
      <Link className="button" to={linkTo}>
        {linkText}
      </Link>
    </section>
  )
}
