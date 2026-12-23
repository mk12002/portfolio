// Renders a project's `deepDive` blocks from projects.json. Each block has a
// title plus any of: description, items (bullets), table {columns, rows}, figures.

// `backticks` in the JSON become inline code.
function Rich({ text }) {
  return String(text).split(/`([^`]+)`/g).map((part, i) =>
    i % 2 ? <code key={i} className="px-1.5 py-0.5 rounded bg-white/10 text-vision text-[0.9em] font-mono break-words">{part}</code> : part
  )
}

export default function DeepDive({ blocks }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null
  return (
    <section className="mb-10">
      <h2 className="text-3xl font-bold mb-6 text-white border-b border-vision/30 pb-3">Deep Dive</h2>
      <div className="space-y-10">
        {blocks.map((block) => (
          <div key={block.title}>
            <h3 className="text-xl font-semibold text-vision mb-3">{block.title}</h3>
            {block.description && <p className="text-gray-300 leading-relaxed mb-4"><Rich text={block.description} /></p>}
            {block.items && (
              <ul className="space-y-2.5 list-disc pl-5 text-gray-300 marker:text-vision">
                {block.items.map((item) => <li key={item}><Rich text={item} /></li>)}
              </ul>
            )}
            {block.table && (
              <div tabIndex={0} className="overflow-x-auto rounded-lg border border-white/10 bg-white/5">
                <table className="w-full text-sm text-left text-gray-300">
                  <thead>
                    <tr className="border-b border-white/20">
                      {block.table.columns.map((col) => <th key={col} scope="col" className="px-4 py-3 font-semibold text-white">{col}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {block.table.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, i) => (
                          <td key={i} className={`px-4 py-3 align-top min-w-[8rem] ${i === 0 ? 'font-medium text-gray-100' : ''}`}><Rich text={cell} /></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {block.figures?.map((fig) => (
              <figure key={fig.src} className="mt-4">
                <img src={fig.src} alt={fig.alt} loading="lazy" className="w-full rounded-lg border border-white/10" />
                <figcaption className="text-sm text-gray-400 mt-2"><Rich text={fig.caption} /></figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
