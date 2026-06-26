export function ContactButton({ icon, href, label }) {
  return (
    <a className="contact-button" href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {icon} {label}
    </a>
  );
}
