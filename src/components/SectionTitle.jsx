export default function SectionTitle({eyebrow, title, accent, text}) {
  return <div className="section-heading">
    <span className="section-eyebrow">{eyebrow}</span>
    <h2>{title} <span>{accent}</span></h2>
    {text && <p>{text}</p>}
  </div>;
}