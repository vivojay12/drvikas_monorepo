import type { ReviewSignal } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { LinkButton } from '../ui/LinkButton';
export function Reviews({ reviews }: { reviews: ReviewSignal[] }) {
  return <section className="section muted"><div className="container"><SectionHeading eyebrow="Public review signals" title="External profiles and patient feedback" lead="Only public review metrics are shown here; no unverifiable testimonials are fabricated." /><div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.source}><p className="source">{review.source}</p><strong>{review.value}</strong><h3>{review.label}</h3><p>{review.detail}</p><LinkButton to={review.url} variant="outline" external>Open profile</LinkButton></article>)}</div></div></section>;
}
