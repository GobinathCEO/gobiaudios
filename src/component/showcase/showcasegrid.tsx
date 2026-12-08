import Arrow from "../../assets/right-arrow.png"
import Img1 from "../../assets/03-amplifier-internal-components-4x3.webp";
import Img2 from "../../assets/06-stereo-amplifier-display-4x3.webp"
import Img3 from "../../assets/07-stereo-amplifier-vu-meters-4x3.jpg"
import Img4 from "../../assets/08-tube-amplifier-4x3.webp"
const ShowCaseGrid = () => {
    const amplifierlist = [
        {
            image: Img1,
            title: '2.1 Stereo Amplifier',
            description: '300W RMS',
        },
        {
            image: Img2,
            title: '5.1 Amplifier',
            description: '1000W RMS',
        },
        {
            image: Img3,
            title: 'Stereo Amplifier',
            description: '200W RMS',
        },
        {
            image: Img4,
            title: '2.1 Stereo Amplifier',
            description: '300W RMS',
        },
        {
            image: Img1,
            title: '5.1 Amplifier',
            description: '1000W RMS',
        },
        {
            image: Img3,
            title: 'Stereo Amplifier',
            description: '200W RMS',
        },
        
    ]

    return (
        <div className="mx-auto w-full max-w-5xl px-2">
            <div className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

                    {amplifierlist.map((item, index) => (
                        <article
                            key={index}
                            className="group w-full max-w-sm overflow-hidden rounded-2xl border border-[#d47ad9]/25 bg-[#17171d]/55 text-left shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 hover:border-[#d47ad9]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.38)]"
                        >

                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#191a20]">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.14]"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111116]/45 via-transparent to-white/[0.04]" />
                            </div>


                            <div className="flex min-h-16 items-center justify-between gap-3 border-t border-white/10 bg-white/[0.035] p-3 backdrop-blur-md">

                                <div className="min-w-0">
                                    <h3 className="truncate text-sm font-semibold tracking-wide text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-left text-white/60">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] transition group-hover:border-[#d47ad9]/40 group-hover:bg-[#d47ad9]/15">
                                    <img src={Arrow} alt="" className="h-4 w-auto opacity-75" />
                                </div>

                            </div>
                        </article>
                    ))}

            </div>
        </div>
    )
}

export default ShowCaseGrid
