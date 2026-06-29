import { siteConfig } from '@/data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {siteConfig.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex gap-6">
          {[
            { label: 'GitHub', href: siteConfig.social.github },
            { label: 'LinkedIn', href: siteConfig.social.linkedin },
            { label: 'Twitter', href: siteConfig.social.twitter },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
