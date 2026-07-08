import { Helmet } from 'react-helmet-async'

interface Props {
  title: string
  description?: string
  jsonLd?: Record<string, unknown>
}

/** Lightweight per-page SEO tag manager (title, meta description, JSON-LD). */
export default function SEO({ title, description, jsonLd }: Props) {
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
