import type { Article } from '../../types';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../ui/SectionHeading';
export function ArticlesPreview({ articles }: { articles: Article[] }) {
  return <section className="section"><div className="container"><SectionHeading eyebrow="Articles and updates" title="Patient education and clinical updates" lead="Concise guidance for symptoms that often require timely specialist review." /><div className="article-strip">{articles.slice(0, 3).map((article) => <article key={article.slug}><time>{new Date(article.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</time><h3><Link to={`/articles/${article.slug}`}>{article.title}</Link></h3><p>{article.summary}</p></article>)}</div></div></section>;
}
