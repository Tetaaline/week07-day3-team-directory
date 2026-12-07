import StatusBadge from "./StatusBadge.jsx"

function MemberCard({ name, role = "Team member", city = "Kigali", available, skills = [], onSelect }) {
  return (
    <article className="flex flex-col gap-2 rounded-lg bg-white p-4 shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold">{name}</h3>
        <StatusBadge available={available} />
      </div>
      <p className="text-sm text-gray-600">
        {role} · {city}
      </p>
      <p className="text-sm">{skills.length > 0 ? skills.join(", ") : "No skills listed yet"}</p>
      <button
        type="button"
        onClick={onSelect}
        className="mt-auto rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
      >
        View profile
      </button>
    </article>
  )
}

export default MemberCard
