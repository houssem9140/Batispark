export function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero">
      <img src={image} alt={title} />
      <div className="page-hero-overlay" />
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
