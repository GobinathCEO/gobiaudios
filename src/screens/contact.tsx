import HorizontalGap from "../component/horizontalgap"
import Whatsapp from "../assets/whatsapp.png"
import Email from "../assets/email.png"
import Call from "../assets/call.png"
import Location from "../assets/location.png"
import ContactPage from "../component/contact/contactpage"
import ToroidalTransformer from "../assets/toroidal-transformer.png"

const Contact = () => {
    const featureList = [
        {
            icon: Whatsapp,
            title: '+91 6380528251',
            description: 'Chat on WhatsApp.',
        },
        {
            icon: Call,
            title: '+91 8489941616',
            description: 'Call for enquiries.',
        },
        {
            icon: Email,
            title: 'gobipriya0123@gmail.com',
            description: 'Email us.',
        },
        {
            icon: Location,
            title: 'Rasipuram,Namakkal,',
            description: 'Tamil Nadu - 637408, India',
            bold: true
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
            <div className="page-content-enter mt-0 mb-0 flex min-h-0 w-full max-w-6xl flex-1 flex-col self-center overflow-y-auto rounded-t-2xl rounded-b-none border border-[#d47ad9]/35 bg-white/[0.05] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-[2px] ring-1 ring-inset ring-white/10 md:p-6">
            <div className="my-auto flex flex-col gap-6 md:flex-row">
            <div className="flex-1">
                <p className="text-white text-2xl font-bold">Contact Us</p>
                <HorizontalGap variable="my-1" />
                <div className="h-1 w-10 bg-[#d47ad9]"></div>
                <HorizontalGap />
                <div className="flex flex-row">
                    <div className="flex-1">
                        <p className="text-white text-sm">
                            Have a build request, repair or upgrade?<br />
                            Get in touch with Gobi Audios.
                        </p>
                        <HorizontalGap variable="my-2" />
                        {
                            featureList?.map((item: any, index: number) => {
                                return (
                                        <div key={index} className="flex flex-row gap-3 items-center my-4">
                                        <div className="h-10 w-10 flex items-center justify-center bg-[#3d2947] rounded-lg">
                                            <img src={item?.icon} alt={item?.title} className="h-6 w-auto" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold ">{item?.title}</p>
                                            <p className={`text-white text-sm ${item?.bold ? "font-bold" : ""}`}>{item?.description}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }

                    </div>

                </div>
            </div>
            <div className="flex flex-1 items-center justify-center">
                <div className="relative h-auto w-full max-w-sm overflow-hidden rounded-2xl border border-[#d47ad9]/35 bg-[#111116]/35 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.25)] backdrop-blur-sm">
                    <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                     <ContactPage/>
                </div>
            </div>
        </div>
        </div>
        </main>
    )
}

export default Contact
