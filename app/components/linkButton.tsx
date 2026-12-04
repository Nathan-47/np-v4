export function LinkButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose inline-block px-4 py-2 mr-2 rounded-lg border border-transparent bg-[#fafafa] text-[#1d1d1d] font-semibold text-sm no-underline hover:bg-transparent hover:text-[#fafafa] hover:border-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9c908] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d1d1d]"
    >
      {children}
    </a>
  );
}