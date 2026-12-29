import HorizontalGap from "../component/horizontalgap"
import ShowCaseGrid from "../component/showcase/showcasegrid"
import ShowCaseTitle from "../component/showcase/showcasetitle"
import ToroidalTransformer from "../assets/toroidal-transformer.png"
import { useState } from "react"

const ShowCase = () => {
    const [selectedBuild, setSelectedBuild] = useState("All")
    return (
        <main className="relative isolate flex h-dvh w-full flex-col overflow-hidden px-6 md:px-10">
            <div className="h-16 shrink-0 md:h-20" />
            <img
                src={ToroidalTransformer}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-xl"
            />
            <div className="absolute inset-0 -z-10 bg-[#111116]/80" />
            <div className="page-content-enter mt-0 mb-0 flex min-h-0 w-full max-w-6xl flex-1 flex-col self-center overflow-hidden rounded-t-2xl rounded-b-none border border-[#d47ad9]/35 bg-white/[0.08] p-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-sm ring-1 ring-inset ring-white/10 md:p-5">
                <ShowCaseTitle selectedMenu={selectedBuild} onSelect={setSelectedBuild} />
                <HorizontalGap variable="my-1" />
                <div className="h-0 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pr-2">
                    <ShowCaseGrid selectedBuild={selectedBuild} />
                </div>
            </div>
        </main>
    )
}

export default ShowCase
