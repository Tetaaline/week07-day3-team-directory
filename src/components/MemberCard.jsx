import StatusBadge from "./StatusBadge.jsx"
import ActionButton from "./ActionButton.jsx"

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
      <div className="mt-auto">
        <ActionButton onClick={onSelect} aria-label={`View profile of ${name}`}>
          View profile
        </ActionButton>
      </div>
    </article>
  )
}

export default MemberCard
