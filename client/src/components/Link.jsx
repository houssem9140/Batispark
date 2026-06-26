export function Link({ href, navigate, children, className, onClick, ...props }) {
  const handleClick = (event) => {
    if (href.startsWith('/')) {
      event.preventDefault();
      navigate(href);
    }
    onClick?.(event);
  };

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

