import HorizontalGap from "../component/horizontalgap"
import AudioWave from "../assets/audio-waveform.png"
import GearIcon from "../assets/settings-gear.png"
import Diamond from "../assets/quality-diamond.png"
import ToroidalTransformer from "../assets/toroidal-transformer.png"
const About = () => {
    const featureList = [
        {
            icon: AudioWave,
            title: 'Custom Builds',
            description: '2.1, 5.1, Stereo and Subwoofer amplifiers.',
        },
        {
            icon: GearIcon,
            title: 'Technical Expertise',
            description: 'Assembly, testing and tuning.',
        },
        {
            icon: Diamond,
            title: 'Quality & Reliability',
            description: 'Branded components and proper QC.',
        },

    ]
    return (
        <main className="relative isolate flex h-dvh w-full flex-col overflow-hidden px-6 pb-0 md:px-10">
            <div className="h-16 shrink-0 md:h-20" />
            <img
                src={ToroidalTransformer}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-xl"
            />
            <div className="absolute inset-0 -z-10 bg-[#111116]/80" />
            <div className="page-content-enter mb-0 mt-0 flex min-h-0 w-full flex-1 flex-col justify-start self-center overflow-y-auto rounded-t-2xl rounded-b-none border border-[#d47ad9]/35 bg-white/[0.05] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-[2px] ring-1 ring-inset ring-white/10 md:justify-center md:p-6">
            <div className="flex flex-col gap-6 md:flex-row">
            <div className="flex-1">
                <p className="text-white text-2xl font-bold">About Us</p>
                <HorizontalGap />
                <div className="h-1 w-10 bg-[#d47ad9]"></div>
                <HorizontalGap />
                <div className="flex flex-row gap-2">
                    <div className="flex-1">
                        <p className="text-white text-sm">
                            Gobi Audios is a custom audio amplifier assembly service focused on building reliable and great sounding audio systems for home and personal setups.
                        </p>
                        <HorizontalGap variable="my-2" />
                        {
                            featureList?.map((item: any, index: number) => {
                                return (
                                    <div key={index} className="flex flex-row gap-3 items-center my-6">
                                        <img src={item?.icon} alt={item?.title} className="h-10 w-auto " />
                                        <div>
                                            <p className="text-white font-bold">{item?.title}</p>
                                            <p className="text-white text-sm">{item?.description}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                        

                    </div>
                </div>
            </div>

            <div className="flex flex-1 items-center justify-center">
                <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[#d47ad9]/35 bg-white/[0.06] shadow-[0_12px_36px_rgba(0,0,0,0.3)] backdrop-blur-sm md:h-80 md:max-w-md">
                    <img src={ToroidalTransformer} alt="Toroidal Transformer" className="block h-full w-full object-cover" />
                    <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
                </div>
            </div>
            </div>
            </div>
        </main>
    )
}

export default About
