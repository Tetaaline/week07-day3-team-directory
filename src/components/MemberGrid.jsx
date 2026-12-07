import MemberCard from "./MemberCard.jsx"

function MemberGrid({ members, onSelect }) {
  if (members.length === 0) {
    return <p className="text-gray-500">No team members yet.</p>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((member) => (
        <MemberCard
          key={member.id}
          name={member.name}
          role={member.role}
          city={member.city}
          available={member.available}
          skills={member.skills}
          onSelect={() => onSelect(member)}
        />
      ))}
    </div>
  )
}

export default MemberGrid
