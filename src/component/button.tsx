import Text from "./text";
const Button = ({
    className = "",
    customStyle = false,
    onClick = ()=>{},
    ...props

}) => {
    return (
        <button
            className={customStyle ? className : `bg-[#9d4fd9] text-white px-4 py-2 rounded-md ${className}`}
            {...props}
            onClick={onClick}
        >
             <Text className="text-xs text-white">{props?.children}</Text>
        </button>
    )
}
export default Button;