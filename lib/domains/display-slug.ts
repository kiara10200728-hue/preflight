const MONO_LABELS: Record<string, string> = {
  dsa: "// data-structures",
  "system-design": "// system-design",
  frontend: "// frontend",
  backend: "// backend",
  behavioral: "// behavioral",
  javascript: "track: javascript",
  python: "track: python",
};

export function formatDomainSlug(slug: string): string {
  return MONO_LABELS[slug] ?? `// ${slug}`;
}
