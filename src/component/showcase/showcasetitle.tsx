import { useState } from "react"
import Button from "../button"
import HorizontalGap from "../horizontalgap"

const ShowCaseTitle = () => {
    const wedonemenu = [
        {
            title: 'All'
        },
        {
            title: '2.1',
        },
        {
            title: '5.1',
        },
        {
            title: 'Stereo',
        },
        {
            title: 'Subwoofer',
        },
    ]
    const [selectedMenu, setSelectedMenu] = useState('All')
    return (
        <div className="flex flex-col mx-2">
            <p className="text-white text-2xl font-bold text-center">Our Builds</p>
            <HorizontalGap variable="my-1" />
            <p className="text-[#c4c7ca] text-sm text-center">A collection of custom audio amplifiers we have assembled.</p>
            <HorizontalGap variable="my-1" />
            <div className="flex flex-row justify-center">
                {
                    wedonemenu?.map((item: any, index: number) => {
                        return (
                            <div key={index} className="flex flex-col items-center mx-1">
                                <Button 
                                    customStyle={true} 
                                    className={`py-1.5 px-3 rounded-full mt-1 hover:opacity-75 ${selectedMenu === item?.title ? 'bg-[#9d4fd9] border border-[#9d4fd9]' : 'bg-[#292a2e] border border-[#3f3f44]'} text-white font-bold hover:border-purple-500/50 transition-all duration-300 cursor-pointer`}
                                    onClick={() => setSelectedMenu(item?.title)}
                                >
                                    <p className="text-white font-bold text-md">{item?.title}</p>
                                </Button>
                            </div>
                        )
                    })
                }

            </div>
        </div>
    )
}

export default ShowCaseTitle
