import TypingPractice from "@/components/typing-practice"
import ThemeToggle from "@/components/theme-toggle"

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-paper)] transition-colors duration-500">
      <ThemeToggle />

      <div className="container mx-auto px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-20">
            <h1 className="text-6xl font-mono font-normal text-[var(--color-charcoal)] tracking-widest uppercase transition-colors duration-300 hover:text-[var(--color-steel)]">
              type
            </h1>
            <div className="mt-6 inline-block">
              <div className="px-6 py-2 border border-[var(--color-concrete)] rounded-full bg-[var(--color-paper)] transition-all duration-300 hover:border-[var(--color-steel)] hover:shadow-sm">
                <p className="text-sm font-mono text-[var(--color-ash)] tracking-wide uppercase">Made By Marco Soto</p>
              </div>
            </div>
          </header>
          <TypingPractice />
        </div>
      </div>
    </main>
  )
}
