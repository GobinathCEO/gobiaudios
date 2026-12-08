const Text = ({
    className = "",
    children ="",
    ...props
    
}) => {
    return (
        <p
            className={`text-xs text-gray-600 ${className}`}
            {...props}
        >
             {children}
        </p>
    )
}
export default Text;