// On the single-domain deployment every app shares this origin's storage.
// Dashboards used to write the same 'theme' key Docusaurus reads, which
// forced the docs into that mode. Drop such a stale value once, so the docs
// follow the system preference again; Docusaurus owns the key from then on.
// Docusaurus applies the stored value in an inline head script before this
// runs, so reload once when something was actually removed.
if (typeof window !== 'undefined') {
  try {
    const marker = 'dicra-docs-theme-reset';
    if (!localStorage.getItem(marker)) {
      const stale = localStorage.getItem('theme') !== null;
      localStorage.removeItem('theme');
      localStorage.setItem(marker, '1');
      if (stale) window.location.reload();
    }
  } catch (e) {
    // storage unavailable, nothing to clean
  }
}
