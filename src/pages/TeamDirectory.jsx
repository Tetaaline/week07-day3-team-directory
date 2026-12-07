import Panel from "../components/Panel.jsx"
import MemberGrid from "../components/MemberGrid.jsx"
import { team } from "../data/team.js"

function TeamDirectory() {
  function handleSelect(person) {
    console.log(`Selected: ${person.name}`)
  }

  // filter makes a new array, so team itself is never changed
  const totalCount = team.length
  const availableCount = team.filter((member) => member.available).length
  const frontendTeam = team.filter((member) => member.team === "Frontend")
  const backendTeam = team.filter((member) => member.team === "Backend")

  return (
    <div className="space-y-6">
      <p className="text-gray-600">
        {totalCount} team members · {availableCount} available
      </p>

      <Panel title="All team members">
        <MemberGrid members={team} onSelect={handleSelect} />
      </Panel>

      <Panel title="Frontend">
        <MemberGrid members={frontendTeam} onSelect={handleSelect} />
      </Panel>

      <Panel title="Backend">
        <MemberGrid members={backendTeam} onSelect={handleSelect} />
      </Panel>
    </div>
  )
}

export default TeamDirectory
