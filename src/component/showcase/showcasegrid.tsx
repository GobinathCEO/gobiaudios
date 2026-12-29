import { useEffect, useState } from "react"
import Arrow from "../../assets/right-arrow.png"
import Build21InsideA from "../../assets/IMG-20261109-WA0001.jpg"
import Build21InsideB from "../../assets/IMG-20261109-WA0006.jpg"
import Build21Front from "../../assets/IMG-20261207-WA0027.jpg"
import Build51Inside from "../../assets/IMG-20261207-WA0013.jpg"
import Build51Setup from "../../assets/IMG-20261207-WA0023.png"
import GobiAmplifier from "../../assets/Gobi Audios Purple Halo Amplifier.png"
type ShowCaseGridProps = { selectedBuild: string }
type AmplifierItem = {
    image: string
    images?: string[]
    title: string
    description: string
    category: string
    credit?: string
    source?: string
}

const ShowCaseGrid = ({ selectedBuild }: ShowCaseGridProps) => {
    const [build21Photo, setBuild21Photo] = useState(0)
    const [build51Photo, setBuild51Photo] = useState(0)

    useEffect(() => {
        if (selectedBuild !== "All" && selectedBuild !== "2.1") return
        const card = document.querySelector<HTMLElement>('[data-build-carousel="2.1"]')
        if (!card) return

        let intervalId: number | undefined
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && intervalId === undefined) {
                setBuild21Photo(0)
                intervalId = window.setInterval(() => {
                    setBuild21Photo((current) => (current + 1) % 3)
                }, 3000)
            } else if (!entry.isIntersecting && intervalId !== undefined) {
                window.clearInterval(intervalId)
                intervalId = undefined
            }
        }, { threshold: 0.25 })

        observer.observe(card)
        return () => {
            observer.disconnect()
            if (intervalId !== undefined) window.clearInterval(intervalId)
        }
    }, [selectedBuild])

    useEffect(() => {
        if (selectedBuild !== "All" && selectedBuild !== "5.1") return
        const card = document.querySelector<HTMLElement>('[data-build-carousel="5.1"]')
        if (!card) return

        let intervalId: number | undefined
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && intervalId === undefined) {
                setBuild51Photo(0)
                intervalId = window.setInterval(() => {
                    setBuild51Photo((current) => (current + 1) % 2)
                }, 3000)
            } else if (!entry.isIntersecting && intervalId !== undefined) {
                window.clearInterval(intervalId)
                intervalId = undefined
            }
        }, { threshold: 0.25 })

        observer.observe(card)
        return () => {
            observer.disconnect()
            if (intervalId !== undefined) window.clearInterval(intervalId)
        }
    }, [selectedBuild])

    const amplifierlist: AmplifierItem[] = [
        {
            image: Build21Front,
            images: [Build21Front, Build21InsideA, Build21InsideB],
            title: 'Gobi Audios 2.1 Build',
            description: 'Custom assembled audio system',
            category: '2.1',
        },
        {
            image: Build51Setup,
            images: [Build51Setup, Build51Inside],
            title: 'Gobi Audios 5.1 Amplifier',
            description: 'Custom 5.1 channel system',
            category: '5.1',
        },
        {
            image: GobiAmplifier,
            title: 'Gobi Audios Bluetooth Speaker',
            description: 'Custom Bluetooth speaker build',
            category: 'Bluetooth Speaker',
        },
        {
            image: GobiAmplifier,
            title: 'Gobi Audios 5.2 Build',
            description: 'Custom 5.2 channel system',
            category: '5.2',
        },
        {
            image: GobiAmplifier,
            title: 'Gobi Audios 7.1 Build',
            description: 'Custom 7.1 channel system',
            category: '7.1',
        },
        {
            image: GobiAmplifier,
            title: 'Gobi Audios 7.2 Build',
            description: 'Custom 7.2 channel system',
            category: '7.2',
        },
        
    ]

    return (
        <div className="mx-auto w-full max-w-5xl px-2">
            <div className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

                    {amplifierlist.filter((item) => selectedBuild === 'All' || item.category === selectedBuild).map((item, index) => {
                        const hasCarousel = Boolean(item.images?.length)
                        const isBuild21 = item.category === '2.1'
                        const photoIndex = isBuild21 ? build21Photo : build51Photo
                        const image = item.images?.[photoIndex] ?? item.image

                        return (
                        <article
                                    key={`${item.category}-${index}`}
                            data-build-carousel={hasCarousel ? item.category : undefined}
                            className="group w-full max-w-sm overflow-hidden rounded-2xl border border-[#d47ad9]/25 bg-[#17171d]/55 text-left shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 hover:border-[#d47ad9]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.38)]"
                        >

                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#191a20]">
                                <img
                                    src={image}
                                    alt={item.title}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    key={hasCarousel ? photoIndex : undefined}
                                    className={`h-full w-full ${hasCarousel || item.credit ? 'object-contain' : 'object-cover'} ${hasCarousel ? 'carousel-photo-enter' : ''} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111116]/45 via-transparent to-white/[0.04]" />
                                {hasCarousel && (
                                    <>
                                        <div className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-2">
                                            {item.images?.map((_, photoIndex) => (
                                                <button
                                                    key={photoIndex}
                                                    type="button"
                                                    aria-label={`Show ${item.category} build photo ${photoIndex + 1}`}
                                                    aria-current={(isBuild21 ? build21Photo : build51Photo) === photoIndex ? "true" : undefined}
                                                    onClick={() => isBuild21 ? setBuild21Photo(photoIndex) : setBuild51Photo(photoIndex)}
                                                    className={`h-2.5 w-2.5 rounded-full border border-white/80 transition-all duration-300 ${(isBuild21 ? build21Photo : build51Photo) === photoIndex ? "scale-110 bg-[#d47ad9]" : "bg-black/50 hover:bg-white/70"}`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>


                            <div className="flex min-h-16 items-center justify-between gap-3 border-t border-white/10 bg-white/[0.035] p-3 backdrop-blur-md">

                                <div className="min-w-0">
                                    <h3 className="truncate text-sm font-semibold tracking-wide text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-left text-white/60">
                                        {item.description}
                                    </p>
                                    {item.credit && item.source && (
                                        <a href={item.source} target="_blank" rel="noreferrer" className="mt-1 block text-[10px] text-white/45 underline underline-offset-2 hover:text-white/75">
                                            Reference photo: {item.credit}
                                        </a>
                                    )}
                                </div>

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] transition group-hover:border-[#d47ad9]/40 group-hover:bg-[#d47ad9]/15">
                                    <img src={Arrow} alt="" className="h-4 w-auto opacity-75" />
                                </div>

                            </div>
                        </article>
                        )
                    })}

            </div>
        </div>
    )
}

export default ShowCaseGrid
