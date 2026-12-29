const words = ['Calm', 'Access', 'Resources', 'Empowered', 'Secure']

export function Band() {
  return (
    <section aria-label="The CARES acronym" className="marquee overflow-hidden border-b border-border bg-paper py-5">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} aria-hidden={copyIndex === 1 ? 'true' : undefined} className="flex items-center">
            {[0, 1].flatMap((repeat) =>
              words.map((word) => (
                <span key={`${repeat}-${word}`} className="flex items-center">
                  <span className="px-6 font-serif text-2xl font-light tracking-tight sm:text-3xl">
                    {word}
                  </span>
                  <span className="text-brass" aria-hidden="true">
                    ✦
                  </span>
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
