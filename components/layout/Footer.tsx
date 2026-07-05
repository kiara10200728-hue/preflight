export function Footer() {
  return (
    <footer className="border-t border-mist bg-paper">
      <div className="mx-auto flex max-w-wide items-center justify-between px-[var(--page-padding-x)] py-6">
        <span className="font-body text-caption text-stone">
          © {new Date().getFullYear()} Preflight
        </span>
        <span className="font-body text-caption text-stone">
          Practice with precision.
        </span>
      </div>
    </footer>
  );
}
