import TextInput from "../textinput"
import AiroPlane from "../../assets/paper-plane.png"
import { useState } from "react";
import { useLanguage } from "../../i18n"
const ContactPage = () => {
    const [enquiryType, setEnquiryType] = useState("");
    const { t } = useLanguage()
    const options = [
        t("form.21"), t("form.51"), t("form.stereo"), t("form.subwoofer"),
        t("form.custom"), t("form.repair"), t("form.other")
    ]

    return (
        <div className="flex flex-col gap-1.5">
            <p className="text-white font-bold text-xl">{t("form.title")}</p>
            <TextInput placeholder={t("form.name")} />
            <TextInput placeholder={t("form.phone")} />
            <TextInput
                placeholder={t("form.type")}
                value={enquiryType}
                onChange={(e: any) => setEnquiryType(e.target.value)}
                options={options}
            />
            <TextInput
                placeholder={t("form.message")}
                multiline
                className="min-h-24 resize-y-none"
            />
            <button className="bg-[#9d4fd9] text-white font-bold py-1.5 px-4 rounded-lg mt-1 hover:opacity-70">
                <div className="flex flex-row items-center justify-center">
                    <img src={AiroPlane} alt="Send" className="h-6 w-auto inline-block mr-2" />
                    <p className="text-white font-bold text-md">{t("form.send")}</p>
                </div>

            </button>
        </div>
    )
}
export default ContactPage
