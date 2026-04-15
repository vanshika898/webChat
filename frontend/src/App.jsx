import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "./components/ui/button";
import { theme } from "./theme";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main
      className="min-h-screen bg-background text-foreground"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.foreground,
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10">
        <section className="overflow-hidden rounded-[2rem] border border-border bg-[rgb(var(--bg)/0.85)] p-8 shadow-card backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-muted px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-foreground/70">
                Centralized theme + Tailwind
              </span>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Tailwind CSS, shared theme tokens, and shadcn-style
                  components.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-foreground/80">
                  A centralized theme using CSS variables and Tailwind custom
                  colors makes your UI consistent and easy to maintain.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button>Start building</Button>
                <Button variant="outline" size="sm">
                  Learn more
                </Button>
              </div>
            </div>
            <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm">
              <div className="flex flex-col gap-6">
                <div className="space-y-2 rounded-3xl bg-muted p-5">
                  <p className="text-sm text-foreground/70">Component count</p>
                  <p className="text-3xl font-semibold text-foreground">
                    {count}
                  </p>
                  <Button
                    size="sm"
                    onClick={() => setCount((prev) => prev + 1)}
                  >
                    Increase count
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-3xl border border-border bg-[rgb(var(--bg)/0.8)] p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.24em] text-foreground/60">
                      Primary
                    </p>
                    <div className="mt-4 h-12 rounded-3xl bg-primary"></div>
                  </div>
                  <div className="rounded-3xl border border-border bg-[rgb(var(--bg)/0.8)] p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.24em] text-foreground/60">
                      Secondary
                    </p>
                    <div className="mt-4 h-12 rounded-3xl bg-secondary"></div>
                  </div>
                  <div className="rounded-3xl border border-border bg-[rgb(var(--bg)/0.8)] p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.24em] text-foreground/60">
                      Accent
                    </p>
                    <div className="mt-4 h-12 rounded-3xl bg-[rgb(var(--accent)/1)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-[2rem] border border-border bg-[rgb(var(--bg)/0.85)] p-8 shadow-card backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                Why centralized theming?
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-foreground/75">
                When colors and component styles live in one place, every page
                can reuse the same tokens with Tailwind and shadcn UI patterns.
              </p>
            </div>
            <Button
              variant="secondary"
              className="inline-flex items-center gap-2"
            >
              <ArrowRight className="h-4 w-4" /> Explore docs
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <article className="rounded-3xl border border-border bg-background p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Tailwind theme
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/75">
                Custom Tailwind colors are mapped to CSS variables so your
                palette adapts across light and dark modes automatically.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-background p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Shadcn-style components
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/75">
                Reusable UI components use `class-variance-authority`,
                `tailwind-merge`, and a simple `cn` helper for composable
                styling.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-background p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Shared theme tokens
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/75">
                A central `theme.js` file exposes color and font tokens you can
                use across components or page layouts.
              </p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
