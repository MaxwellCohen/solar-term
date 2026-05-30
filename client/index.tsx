import { Link, Route, Router, Routes } from "lakebed/client";
import { PWA_BOOTSTRAP } from "./pwaBootstrap";
import { ThemeToggle } from "./components/ThemeToggle";
import { useTheme } from "./hooks/useTheme";
import { HomePage } from "./pages/HomePage";
import { TermDetailPage } from "./pages/TermDetailPage";
import { TermsPage } from "./pages/TermsPage";

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Noto+Serif+SC:wght@400;600&family=Noto+Serif+TC:wght@400;600&display=swap');

  :root {
    color-scheme: light;
    --paper: #f5f0e6;
    --card: #faf6ee;
    --ink: #1a1612;
    --ink-soft: #3d3630;
    --ink-muted: #6b6258;
    --spring: #3d6b4f;
    --summer: #a63d2f;
    --autumn: #b8860b;
    --winter: #3d4a6b;
    --grain-opacity: 0.04;
  }

  :root[data-theme="dark"] {
    color-scheme: dark;
    --paper: #12100e;
    --card: #1c1916;
    --ink: #ece5d8;
    --ink-soft: #c9bfb0;
    --ink-muted: #8f8578;
    --spring: #6aab82;
    --summer: #e07a6a;
    --autumn: #d4a84a;
    --winter: #8aa3d4;
    --grain-opacity: 0.06;
  }

  .font-display { font-family: 'Cormorant Garamond', Georgia, serif; }
  .font-serif-sc { font-family: 'Noto Serif SC', serif; }
  .font-serif-tc { font-family: 'Noto Serif TC', serif; }

  .bg-gradient-radial {
    background: radial-gradient(circle, var(--tw-gradient-from), transparent 70%);
  }

  body {
    background-color: var(--paper);
    color: var(--ink);
    transition: background-color 0.25s ease, color 0.25s ease;
    background-image:
      url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  }

  :root[data-theme="dark"] body {
    background-image:
      url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
  }

  @keyframes rise {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-rise { animation: rise 0.7s ease-out forwards; }
  .delay-1 { animation-delay: 0.1s; opacity: 0; }
  .delay-2 { animation-delay: 0.2s; opacity: 0; }
`;

function Layout({ children }: { children: import("preact").ComponentChildren }) {
  const { isDark, toggle } = useTheme();

  return (
    <main class="min-h-screen px-5 py-8 text-[var(--ink)] md:px-8 md:py-12">
      <div class="mx-auto max-w-4xl">
        <header class="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ink)]/10 pb-6">
          <div>
            <Link class="group block" to="/">
              <p class="text-xs tracking-[0.25em] text-[var(--ink-muted)] uppercase">二十四节气</p>
              <h1 class="font-display text-3xl text-[var(--ink)] transition group-hover:opacity-80 md:text-4xl">
                Solar Terms
              </h1>
            </Link>
          </div>
          <div class="flex items-center gap-4">
            <nav class="flex gap-6 text-sm font-medium text-[var(--ink-muted)]">
              <Link class="hover:text-[var(--ink)] aria-[current]:text-[var(--ink)]" to="/">
                Today
              </Link>
              <Link class="hover:text-[var(--ink)]" to="/terms">
                All 24
              </Link>
            </nav>
            <ThemeToggle isDark={isDark} onToggle={toggle} />
          </div>
        </header>
        {children}
      </div>
    </main>
  );
}

const THEME_BOOTSTRAP = `(function(){try{var p=localStorage.getItem("solar-term-theme");var d=p==="dark"||(p!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.dataset.theme="dark";document.documentElement.style.colorScheme="dark";}}catch(e){}})();`;

export function App() {
  return (
    <Router>
      <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      <script dangerouslySetInnerHTML={{ __html: PWA_BOOTSTRAP }} />
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_STYLES }} />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/terms/:id" element={<TermDetailPage />} />
          <Route
            path="*"
            element={
              <section>
                <h1 class="font-display text-3xl">Not found</h1>
                <Link class="mt-4 inline-block text-[var(--ink-muted)]" to="/">
                  ← Home
                </Link>
              </section>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}
