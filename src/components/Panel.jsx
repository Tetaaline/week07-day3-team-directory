function Panel({ title, children }) {
  return (
    <section className="rounded-lg bg-gray-50 p-5 shadow-inner">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default Panel
