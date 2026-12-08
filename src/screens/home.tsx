import { useNavigate } from "react-router-dom"
import Button from "../component/button"
import AmplifierHero from "../assets/home-amplifier-hero-v2.png"
import CustomBuild from "../assets/oscilloscope.png"
import ServiceUpgrade from "../assets/service-upgrade.png"
import QualityShield from "../assets/quality-shield.png"

const Home = () => {
    const navigate = useNavigate()

    const features = [
        { icon: CustomBuild, title: "Custom Build", description: "Made for your requirements" },
        { icon: ServiceUpgrade, title: "Service & Upgrade", description: "Modify · Repair · Improve" },
        { icon: QualityShield, title: "Quality Components", description: "Reliable and tested" },
    ]

    return (
        <main className="relative isolate flex min-h-dvh w-full flex-col overflow-hidden bg-[#111217] pb-5">
            <img
                src={AmplifierHero}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-2xl opacity-60"
            />
            <div className="absolute inset-0 -z-10 bg-[#111217]/55" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(164,58,202,0.2),transparent_42%)]" />
            <img
                src={AmplifierHero}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 z-0 hidden h-full w-full object-cover object-center md:block"
            />
            <div className="pointer-events-none absolute inset-0 z-0 hidden bg-gradient-to-r from-[#111217]/95 via-[#111217]/60 to-transparent md:block" />
            <div className="pointer-events-none absolute inset-0 z-0 hidden bg-[linear-gradient(0deg,rgba(17,18,23,0.6),transparent_32%)] md:block" />
            <div className="h-12 shrink-0 md:h-14" />

            <section className="relative z-10 flex w-full flex-1 flex-col justify-start overflow-hidden md:justify-center md:min-h-[min(68vh,48rem)]">

                {/* Mobile product image sits near the top instead of falling below the hero copy. */}
                <div className="relative h-[clamp(12rem,30vh,17rem)] w-full overflow-hidden md:hidden">
                    <img
                        src={AmplifierHero}
                        alt="Gobi Audios Purple Halo amplifier"
                        className="h-full w-full object-cover object-right"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#111217] to-transparent" />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 md:px-10 md:py-14">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#d47ad9] sm:text-sm">
                        Built for better listening
                    </p>
                    <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Custom Audio
                        <br />
                        Amplifier Assembly
                    </h1>
                    <p className="mt-4 text-lg font-medium text-white/70 sm:text-xl">
                        Build · Upgrade · Repair
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/75 sm:text-base">
                        Custom-built amplifiers for home, studio, and entertainment setups.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Button
                            customStyle={true}
                            onClick={() => navigate("/showcase")}
                            className="rounded-lg border border-[#bc62e8]/60 bg-[#a83ed4] px-5 py-3 font-semibold text-white shadow-[0_8px_24px_rgba(168,62,212,0.28)] transition duration-200 hover:border-[#d68bfa] hover:bg-[#b44ae0] hover:shadow-[0_10px_30px_rgba(168,62,212,0.42)]"
                        >
                            View Showcase →
                        </Button>
                        <Button
                            customStyle={true}
                            onClick={() => navigate("/contact")}
                            className="rounded-lg border border-white/40 bg-white/[0.04] px-5 py-3 font-semibold text-white backdrop-blur-sm transition duration-200 hover:border-[#d47ad9]/70 hover:bg-white/10"
                        >
                            Contact Us
                        </Button>
                    </div>
                </div>

            </section>

            <section className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 border-t border-white/10 px-5 pt-4 sm:px-8 sm:pt-5 md:px-10 sm:grid-cols-3">
                {features.map((feature, index) => (
                    <div
                        key={feature.title}
                        className={`flex items-center gap-3 py-3 sm:justify-center sm:py-2 lg:justify-start ${index > 0 ? "sm:border-l sm:border-white/10 sm:pl-5" : ""}`}
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d47ad9]/30 bg-[#d47ad9]/10">
                            <img src={feature.icon} alt="" className="h-6 w-6 object-contain" />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-white">{feature.title}</h2>
                            <p className="mt-0.5 text-xs text-white/55">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </section>
        </main>
    )
}

export default Home
