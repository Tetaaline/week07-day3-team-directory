const variantClasses = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
}

// variant is taken out so it never reaches the <button> as an unknown HTML attribute
function ActionButton({ variant = "primary", children, ...buttonProps }) {
  return (
    <button
      type="button"
      {...buttonProps}
      className={`rounded px-3 py-1 text-sm ${variantClasses[variant]}`}
    >
      {children}
    </button>
  )
}

export default ActionButton
