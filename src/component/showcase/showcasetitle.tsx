import Button from "../button"
import HorizontalGap from "../horizontalgap"
import { useLanguage } from "../../i18n"

type ShowCaseTitleProps = { selectedMenu: string; onSelect: (menu: string) => void }

const ShowCaseTitle = ({ selectedMenu, onSelect }: ShowCaseTitleProps) => {
    const { t } = useLanguage()
    const wedonemenu = [
        {
            title: 'All', label: t("showcase.all")
        },
        {
            title: '2.1', label: '2.1',
        },
        {
            title: '5.1', label: '5.1',
        },
        {
            title: '5.2', label: '5.2',
        },
        {
            title: '7.1', label: '7.1',
        },
        {
            title: '7.2', label: '7.2',
        },
        {
            title: 'Bluetooth Speaker', label: t("showcase.bluetooth"),
        },
    ]
    return (
        <div className="flex flex-col mx-2">
            <p className="text-white text-2xl font-bold text-center">{t("showcase.title")}</p>
            <HorizontalGap variable="my-1" />
            <p className="text-[#c4c7ca] text-sm text-center">{t("showcase.subtitle")}</p>
            <HorizontalGap variable="my-1" />
            <div className="flex flex-row justify-center">
                {
                    wedonemenu?.map((item: any, index: number) => {
                        return (
                            <div key={index} className="flex flex-col items-center mx-1">
                                <Button 
                                    customStyle={true} 
                                    className={`py-1.5 px-3 rounded-full mt-1 hover:opacity-75 ${selectedMenu === item?.title ? 'bg-[#9d4fd9] border border-[#9d4fd9]' : 'bg-[#292a2e] border border-[#3f3f44]'} text-white font-bold hover:border-purple-500/50 transition-all duration-300 cursor-pointer`}
                                    onClick={() => onSelect(item?.title)}
                                >
                                    <p className="text-white font-bold text-md">{item?.label}</p>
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
