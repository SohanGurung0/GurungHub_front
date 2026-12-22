export default function Footer() {
  const footerLinks = ['ABOUT', 'FAQ', 'Blog', 'Contact us'];

  return (
    <footer className="w-full mt-8 py-8 text-center text-sm transition-colors bg-footer border-t border-border-theme shadow-border text-text-muted">
      <div className="flex justify-center items-center space-x-6 mb-4">
        {footerLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="hover:text-brand-red font-bold text-xs uppercase tracking-wider transition-colors text-text-primary"
          >
            {link}
          </a>
        ))}
      </div>
      <p className="text-xs text-text-muted">
        Copyright © 2026 GurungHub · <a href="#" className="hover:underline">Directory</a> · <a href="#" className="hover:underline">Terms</a> · <a href="#" className="hover:underline">Privacy</a> · <a href="#" className="hover:underline">Cookies</a>
      </p>
    </footer>
  );
}
