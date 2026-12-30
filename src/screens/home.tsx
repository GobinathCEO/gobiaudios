import { useRef, useState } from "react"
import type { PointerEvent } from "react"
import Button from "../component/button"
import ContactPage from "../component/contact/contactpage"
import ShowCaseGrid from "../component/showcase/showcasegrid"
import ShowCaseTitle from "../component/showcase/showcasetitle"
import AmplifierHero from "../assets/home-amplifier-hero-v2.png"
import CustomBuild from "../assets/oscilloscope.png"
import ServiceUpgrade from "../assets/service-upgrade.png"
import QualityShield from "../assets/quality-shield.png"
import AudioWave from "../assets/audio-waveform.png"
import GearIcon from "../assets/settings-gear.png"
import Diamond from "../assets/quality-diamond.png"
import ToroidalTransformer from "../assets/toroidal-transformer.png"
import Whatsapp from "../assets/whatsapp.png"
import Email from "../assets/email.png"
import Call from "../assets/call.png"
import Location from "../assets/location.png"
import WaveMark from "../assets/wave-mark.png"
import { useLanguage } from "../i18n"

const Home = () => {
    const [selectedBuild, setSelectedBuild] = useState("All")
    const heroArtworkRef = useRef<HTMLImageElement>(null)
    const { t } = useLanguage()
    const features = [
        { icon: CustomBuild, title: t("feature.customBuild"), description: t("feature.customBuild.copy") },
        { icon: ServiceUpgrade, title: t("feature.service"), description: t("feature.service.copy") },
        { icon: QualityShield, title: t("feature.quality"), description: t("feature.quality.copy") },
    ]
    const aboutFeatures = [
        { icon: AudioWave, title: t("about.custom"), description: t("about.custom.copy") },
        { icon: GearIcon, title: t("about.expertise"), description: t("about.expertise.copy") },
        { icon: Diamond, title: t("about.quality"), description: t("about.quality.copy") },
    ]
    const contactDetails = [
        { icon: Whatsapp, title: "+91 6380528251", description: t("contact.whatsapp") },
        { icon: Call, title: "+91 8489941616", description: t("contact.call") },
        { icon: Email, title: "gobipriya0123@gmail.com", description: t("contact.email") },
        { icon: Location, title: "Rasipuram, Namakkal", description: t("contact.location") },
    ]

    const scrollTo = (id: string) => {
        const section = document.getElementById(id)
        if (!section) return
        section.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
        const artwork = heroArtworkRef.current
        if (!artwork || event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const bounds = event.currentTarget.getBoundingClientRect()
        const horizontal = (event.clientX - bounds.left) / bounds.width
        const vertical = (event.clientY - bounds.top) / bounds.height
        const rotateX = (0.5 - vertical) * 3
        const rotateY = (horizontal - 0.5) * 3
        artwork.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`
    }

    const resetHeroArtwork = () => {
        if (heroArtworkRef.current) {
            heroArtworkRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1.02)"
        }
    }

    return (
        <main className="relative isolate w-full overflow-x-hidden bg-[#111217] text-white">
            <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(164,58,202,0.16),transparent_42%)]" />
            <div aria-hidden="true" className="pointer-events-none fixed left-1/2 top-1/2 z-0 h-[min(72vh,680px)] w-[min(72vh,680px)] max-h-[calc(100dvh-8rem)] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2">
                <img src={WaveMark} alt="" className="h-full w-full object-contain opacity-[0.09] mix-blend-screen" />
                <div className="wave-mark-trace absolute inset-0" style={{ maskImage: `url("${WaveMark}")`, WebkitMaskImage: `url("${WaveMark}")` }} />
            </div>
            <section id="home" onPointerMove={handleHeroPointerMove} onPointerLeave={resetHeroArtwork} className="relative z-10 flex min-h-dvh flex-col justify-center overflow-hidden pb-6">
                <img ref={heroArtworkRef} src={AmplifierHero} alt="" aria-hidden="true" className="hero-3d-artwork absolute inset-0 -z-10 h-full w-full object-cover opacity-35 blur-[2px] md:opacity-55" />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#111217]/95 via-[#111217]/75 to-[#111217]/30" />
                <div className="h-20 shrink-0" />
                <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 md:px-10">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#d47ad9] sm:text-sm">{t("hero.eyebrow")}</p>
                    <h1 className="text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">{t("hero.title.first")}<br />{t("hero.title.second")}</h1>
                    <p className="mt-4 text-lg font-medium text-white/70 sm:text-xl">{t("hero.tagline")}</p>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/75 sm:text-base">{t("hero.copy")}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Button customStyle onClick={() => scrollTo("showcase")} className="rounded-lg border border-[#bc62e8]/60 bg-[#a83ed4] px-5 py-3 font-semibold text-white shadow-[0_8px_24px_rgba(168,62,212,0.28)] transition hover:bg-[#b44ae0]">{t("hero.explore")}</Button>
                        <Button customStyle onClick={() => scrollTo("contact")} className="rounded-lg border border-white/40 bg-white/[0.04] px-5 py-3 font-semibold text-white backdrop-blur-sm transition hover:border-[#d47ad9]/70 hover:bg-white/10">{t("hero.contact")}</Button>
                    </div>
                    <div className="mt-12 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
                        {features.map((feature) => <div key={feature.title} className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d47ad9]/30 bg-[#d47ad9]/10"><img src={feature.icon} alt="" className="h-6 w-6 object-contain" /></div>
                            <div><h2 className="text-sm font-semibold">{feature.title}</h2><p className="mt-0.5 text-xs text-white/55">{feature.description}</p></div>
                        </div>)}
                    </div>
                </div>
            </section>

            <section id="showcase" className="relative z-10 min-h-dvh border-t border-white/10 px-4 py-16 sm:px-8 md:px-10">
                <div className="mx-auto w-full max-w-6xl rounded-2xl border border-[#d47ad9]/25 bg-white/[0.045] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-sm sm:p-6">
                    <ShowCaseTitle selectedMenu={selectedBuild} onSelect={setSelectedBuild} />
                    <div className="mt-4 max-h-[70vh] overflow-y-auto pr-1"><ShowCaseGrid selectedBuild={selectedBuild} /></div>
                </div>
            </section>

            <section id="about" className="relative z-10 min-h-dvh border-t border-white/10 px-4 py-16 sm:px-8 md:px-10">
                <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-2xl border border-[#d47ad9]/25 bg-white/[0.045] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-sm sm:p-8 md:grid-cols-2 md:items-center">
                    <div>
                        <p className="text-2xl font-bold">{t("about.title")}</p><div className="my-4 h-1 w-10 bg-[#d47ad9]" />
                        <p className="text-sm leading-6 text-white/75">{t("about.copy")}</p>
                        <div className="mt-5 space-y-5">{aboutFeatures.map((item) => <div key={item.title} className="flex items-center gap-3"><img src={item.icon} alt="" className="h-10 w-10 object-contain" /><div><p className="font-bold">{item.title}</p><p className="text-sm text-white/70">{item.description}</p></div></div>)}</div>
                    </div>
                    <img src={ToroidalTransformer} alt="Toroidal transformer used in an amplifier build" loading="lazy" className="h-64 w-full rounded-xl border border-[#d47ad9]/30 object-cover md:h-80" />
                </div>
            </section>

            <section id="contact" className="relative z-10 min-h-dvh border-t border-white/10 px-4 py-16 sm:px-8 md:px-10">
                <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-2xl border border-[#d47ad9]/25 bg-white/[0.045] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-sm sm:p-8 md:grid-cols-2">
                    <div><p className="text-2xl font-bold">{t("contact.title")}</p><div className="my-4 h-1 w-10 bg-[#d47ad9]" /><p className="text-sm leading-6 text-white/75">{t("contact.copy")}</p>
                        <div className="mt-5 space-y-4">{contactDetails.map((item) => <div key={item.title} className="flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3d2947]"><img src={item.icon} alt="" className="h-6 w-6 object-contain" /></div><div><p className="font-bold">{item.title}</p><p className="text-sm text-white/70">{item.description}</p></div></div>)}</div>
                    </div>
                    <div className="self-center rounded-2xl border border-[#d47ad9]/30 bg-[#111116]/45 p-4"><ContactPage /></div>
                </div>
            </section>
            <footer className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/45">Gobi Audios · {t("footer")}</footer>
        </main>
    )
}

export default Home
