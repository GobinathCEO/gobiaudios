import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Button from "../button"
import { useLanguage } from "../../i18n"

const HeaderComp = () => {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const { t } = useLanguage()
    const [activeSection, setActiveSection] = useState("home")

    const options = [
        { name: t("nav.home"), section: 'home' },
        { name: t("nav.showcase"), section: 'showcase' },
        { name: t("nav.about"), section: 'about' },
        { name: t("nav.contact"), section: 'contact' },
    ]
    const handleClick = (section: string) => {
        const scrollToSection = () => {
            const target = document.getElementById(section)
            if (!target) return
            const scrollContainer = document.querySelector<HTMLElement>(".app-scroll-container")
            if (!scrollContainer) {
                target.scrollIntoView({ behavior: "smooth", block: "start" })
                return
            }

            const targetTop = target.getBoundingClientRect().top - scrollContainer.getBoundingClientRect().top + scrollContainer.scrollTop
            scrollContainer.scrollTo({ top: targetTop, behavior: "smooth" })
        }
        if (pathname !== '/home') {
            navigate('/home')
            window.setTimeout(scrollToSection, 80)
        } else {
            scrollToSection()
        }
    }

    useEffect(() => {
        if (pathname !== "/home") return
        const scrollContainer = document.querySelector<HTMLElement>(".app-scroll-container")
        if (!scrollContainer) return

        const sectionIds = ["home", "showcase", "about", "contact"]
        const updateActiveSection = () => {
            const marker = scrollContainer.getBoundingClientRect().top + scrollContainer.clientHeight * 0.35
            const sections = sectionIds
                .map((id) => document.getElementById(id))
                .filter((section): section is HTMLElement => section !== null)
            const currentSection = sections
                .filter((section) => section.getBoundingClientRect().top <= marker)
                .at(-1) ?? sections[0]

            if (currentSection) setActiveSection(currentSection.id)
        }

        updateActiveSection()
        scrollContainer.addEventListener("scroll", updateActiveSection, { passive: true })
        window.addEventListener("resize", updateActiveSection)
        return () => {
            scrollContainer.removeEventListener("scroll", updateActiveSection)
            window.removeEventListener("resize", updateActiveSection)
        }
    }, [pathname])

    return (
        <nav aria-label="Main navigation" className="theme-nav-bar flex items-center gap-0.5 rounded-full p-1.5 sm:gap-2 sm:p-2">
                {
                    options.map((item) => {
                        return (
                            <Button
                                key={item.section}
                                customStyle={true}
                                aria-current={activeSection === item.section && pathname === "/home" ? "page" : undefined}
                                className={`whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.04] active:translate-y-0 active:scale-95 sm:px-5 sm:py-2.5 sm:text-sm ${activeSection === item.section && pathname === "/home" ? "border-[#d47ad9]/50 bg-[#d47ad9]/20 text-white shadow-[0_4px_16px_rgba(212,122,217,0.18)]" : "border-transparent bg-transparent text-white/75 hover:border-white/10 hover:bg-white/[0.07] hover:text-white"}`}
                                onClick={() => handleClick(item.section)}
                            >
                                {item.name}
                            </Button>
                        )
                    })
                }
        </nav>

    )
}
export default HeaderComp
