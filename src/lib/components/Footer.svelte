<footer>
  <p>© {new Date().getFullYear()} Vadim Egorov</p>
  <nav aria-label="Footer">
    <a href="/projects">All projects</a>
    <a href="/about">About</a>
  </nav>
</footer>

<style>
  footer {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 24px;
    align-items: center;
    justify-content: space-between;
    max-width: calc(1240px + var(--edge-l) + var(--edge-r));
    margin-inline: auto;
    padding: 20px var(--edge-r) calc(24px + env(safe-area-inset-bottom, 0px))
      var(--edge-l);
    color: var(--muted);
  }

  nav {
    display: flex;
    gap: 8px;
    margin-right: -10px;
  }

  a {
    padding: 11px 10px;
    transition: color 160ms ease;
  }

  @media (hover: hover) and (pointer: fine) {
    a:hover {
      color: var(--ink);
    }
  }
</style>
