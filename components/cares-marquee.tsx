const words = ['Calm', 'Access', 'Resources', 'Empowered', 'Secure']

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {Array.from({ length: 3 }).flatMap((_, round) =>
        words.map((word) => (
          <li key={`${round}-${word}`} className="flex items-center">
            <span className="px-8 font-serif text-base italic text-ink sm:px-10 sm:text-lg">{word}</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-brass" />
          </li>
        )),
      )}
    </ul>
  )
}

export function CaresMarquee() {
  return (
    <div className="marquee overflow-hidden border-y border-brass/40 bg-paper py-4" role="region" aria-label="CARES: Calm, Access, Resources, Empowered, Secure">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
