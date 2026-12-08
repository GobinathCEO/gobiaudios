import brandlogo from "../../assets/brandlogo.png"
import { useLayoutEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Button from "../button"

const HeaderComp = () => {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const navRef = useRef<HTMLDivElement>(null)
    const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
    const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false })

    const options = [
        {
            name: 'Home',
            navigateTo: '/home',
        },
        {
            name: 'ShowCase',
            navigateTo: '/showcase',
        },
        {
            name: 'About',
            navigateTo: '/about',
        },
        {
            name: 'Contact',
            navigateTo: '/contact',
        },

    ]
    const handleClick = (navigateTo: string) => {
        if (navigateTo && navigateTo !== pathname) {
            navigate(navigateTo);
        }
    }

    useLayoutEffect(() => {
        const measureButton = (path: string) => {
            const nav = navRef.current
            const button = buttonRefs.current[path]
            if (!nav || !button) return null

            const navRect = nav.getBoundingClientRect()
            const buttonRect = button.getBoundingClientRect()
            return { left: buttonRect.left - navRect.left, width: buttonRect.width, visible: true }
        }

        const updateIndicator = () => {
            const target = measureButton(pathname)
            if (target) setIndicator(target)
        }
        updateIndicator()
        window.addEventListener("resize", updateIndicator)

        return () => {
            window.removeEventListener("resize", updateIndicator)
        }
    }, [pathname])

    return (

        <div className="flex items-center">
            <div className="flex-1 ">
                <img
                    className="h-12 w-auto md:h-14"
                    src={brandlogo}
                    alt="Brand Logo"
                />
            </div>
            <div ref={navRef} className="relative flex flex-1 flex-row items-center justify-center gap-4 pb-2 sm:gap-6 lg:gap-10">
                {
                    options.map((item) => {
                        return (
                            <Button
                                key={item?.navigateTo}
                                ref={(node: HTMLButtonElement | null) => { buttonRefs.current[item.navigateTo] = node }}
                                customStyle={true}
                                className="whitespace-nowrap px-1 py-2 font-bold transition-opacity hover:opacity-75"
                                onClick={() =>handleClick(item?.navigateTo)}
                            >
                                {item.name}
                            </Button>
                        )
                    })
                }
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-[#d47ad9] transition-[transform,width,opacity] duration-300 ease-out"
                    style={{
                        width: `${indicator.width}px`,
                        transform: `translateX(${indicator.left}px)`,
                        opacity: indicator.visible ? 1 : 0,
                    }}
                />
            </div>

        </div>

    )
}
export default HeaderComp
