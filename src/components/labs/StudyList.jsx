/** Numbered designs one under another, with a picker that stays at the bottom of the screen. */
export default function StudyList({ prefix, label, studies }) {
  return (
    <>
      <ol>
        {studies.map(({ name, note, content }, index) => (
          <li key={name} id={`${prefix}-${index + 1}`} className="scroll-mt-20 pt-10 pb-20 sm:pb-28">
            <div lang="id" className="wrap mb-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm sm:mb-12">
              <h2>
                {index + 1}. {name}
              </h2>
              <p className="text-muted">{note}</p>
            </div>
            {content}
          </li>
        ))}
      </ol>
      <nav lang="id" aria-label={label} className="sticky bottom-3 z-30 mx-auto w-fit max-w-[calc(100vw-1rem)] rounded-full border border-line bg-paper/80 p-1 backdrop-blur-xl">
        <ul className="flex">
          {studies.map(({ name }, index) => (
            <li key={name}>
              <a
                href={`#${prefix}-${index + 1}`}
                title={name}
                aria-label={`${index + 1}. ${name}`}
                className="grid size-8 place-items-center rounded-full text-sm text-muted tabular-nums transition-colors hover:bg-raised hover:text-text sm:size-9"
              >
                {index + 1}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
