function StatusBadge({ available }) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${
        available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {available ? "Available" : "Busy"}
    </span>
  )
}

export default StatusBadge
