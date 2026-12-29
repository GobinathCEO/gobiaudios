import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"

export type Language = "en" | "ta" | "hi"

const translations: Record<Language, Record<string, string>> = {
    en: {
        "brand.tagline": "Custom Amplifier Assembly",
        "nav.home": "Home", "nav.showcase": "Showcase", "nav.about": "About", "nav.contact": "Contact", "nav.language": "Language",
        "hero.eyebrow": "Built for better listening", "hero.title.first": "Custom Audio", "hero.title.second": "Amplifier Assembly", "hero.tagline": "Build · Upgrade · Repair", "hero.copy": "Custom-built amplifiers for home, studio, and entertainment setups.", "hero.explore": "Explore builds ↓", "hero.contact": "Contact us",
        "feature.customBuild": "Custom Build", "feature.customBuild.copy": "Made for your requirements", "feature.service": "Service & Upgrade", "feature.service.copy": "Modify · Repair · Improve", "feature.quality": "Quality Components", "feature.quality.copy": "Reliable and tested",
        "showcase.title": "Our Builds", "showcase.subtitle": "Explore our custom 2.1 and 5.1 amplifier builds.", "showcase.all": "All", "showcase.bluetooth": "Bluetooth Speaker",
        "build.21.title": "Gobi Audios 2.1 Build", "build.21.copy": "Custom assembled audio system", "build.51.title": "Gobi Audios 5.1 Amplifier", "build.51.copy": "Custom 5.1 channel system", "build.bluetooth.title": "Gobi Audios Bluetooth Speaker", "build.bluetooth.copy": "Custom Bluetooth speaker build", "build.52.title": "Gobi Audios 5.2 Build", "build.52.copy": "Custom 5.2 channel system", "build.71.title": "Gobi Audios 7.1 Build", "build.71.copy": "Custom 7.1 channel system", "build.72.title": "Gobi Audios 7.2 Build", "build.72.copy": "Custom 7.2 channel system",
        "about.title": "About Gobi Audios", "about.copy": "Gobi Audios is a custom audio amplifier assembly service focused on building reliable and great sounding audio systems for home and personal setups.", "about.custom": "Custom Builds", "about.custom.copy": "2.1, 5.1, Stereo and Subwoofer amplifiers.", "about.expertise": "Technical Expertise", "about.expertise.copy": "Assembly, testing and tuning.", "about.quality": "Quality & Reliability", "about.quality.copy": "Branded components and proper QC.",
        "contact.title": "Contact us", "contact.copy": "Have a build request, repair or upgrade? Get in touch with Gobi Audios.", "contact.whatsapp": "Chat on WhatsApp.", "contact.call": "Call for enquiries.", "contact.email": "Email us.", "contact.location": "Tamil Nadu - 637408, India",
        "form.title": "Send an Enquiry", "form.name": "Your Name", "form.phone": "Phone Number", "form.type": "Select Enquiry Type", "form.message": "Your Message", "form.send": "Send Message", "form.21": "2.1 Amplifier", "form.51": "5.1 Home Theater", "form.stereo": "Stereo Amplifier", "form.subwoofer": "Subwoofer Amplifier", "form.custom": "Custom Amplifier", "form.repair": "Repair & Service", "form.other": "Other",
        "footer": "Custom amplifier assembly",
    },
    ta: {
        "brand.tagline": "தனிப்பயன் ஆம்ப்ளிஃபையர் தயாரிப்பு",
        "nav.home": "முகப்பு", "nav.showcase": "காட்சிகள்", "nav.about": "எங்களைப் பற்றி", "nav.contact": "தொடர்பு", "nav.language": "மொழி",
        "hero.eyebrow": "சிறந்த ஒலி அனுபவத்திற்காக", "hero.title.first": "தனிப்பயன் ஆடியோ", "hero.title.second": "ஆம்ப்ளிஃபையர் தயாரிப்பு", "hero.tagline": "உருவாக்கம் · மேம்பாடு · பழுது நீக்கம்", "hero.copy": "வீடு, ஸ்டூடியோ மற்றும் பொழுதுபோக்கு அமைப்புகளுக்கான தனிப்பயன் ஆம்ப்ளிஃபையர்கள்.", "hero.explore": "உருவாக்கங்களைப் பாருங்கள் ↓", "hero.contact": "தொடர்பு கொள்ளுங்கள்",
        "feature.customBuild": "தனிப்பயன் உருவாக்கம்", "feature.customBuild.copy": "உங்கள் தேவைக்கேற்ப", "feature.service": "சேவை மற்றும் மேம்பாடு", "feature.service.copy": "மாற்றம் · பழுது நீக்கம் · மேம்பாடு", "feature.quality": "தரமான பாகங்கள்", "feature.quality.copy": "நம்பகமானதும் சோதிக்கப்பட்டதும்",
        "showcase.title": "எங்கள் உருவாக்கங்கள்", "showcase.subtitle": "எங்கள் தனிப்பயன் 2.1 மற்றும் 5.1 ஆம்ப்ளிஃபையர்களைப் பாருங்கள்.", "showcase.all": "அனைத்தும்", "showcase.bluetooth": "ப்ளூடூத் ஸ்பீக்கர்",
        "build.21.title": "Gobi Audios 2.1 உருவாக்கம்", "build.21.copy": "தனிப்பயனாக இணைக்கப்பட்ட ஆடியோ அமைப்பு", "build.51.title": "Gobi Audios 5.1 ஆம்ப்ளிஃபையர்", "build.51.copy": "தனிப்பயன் 5.1 சேனல் அமைப்பு", "build.bluetooth.title": "Gobi Audios ப்ளூடூத் ஸ்பீக்கர்", "build.bluetooth.copy": "தனிப்பயன் ப்ளூடூத் ஸ்பீக்கர்", "build.52.title": "Gobi Audios 5.2 உருவாக்கம்", "build.52.copy": "தனிப்பயன் 5.2 சேனல் அமைப்பு", "build.71.title": "Gobi Audios 7.1 உருவாக்கம்", "build.71.copy": "தனிப்பயன் 7.1 சேனல் அமைப்பு", "build.72.title": "Gobi Audios 7.2 உருவாக்கம்", "build.72.copy": "தனிப்பயன் 7.2 சேனல் அமைப்பு",
        "about.title": "Gobi Audios பற்றி", "about.copy": "வீடு மற்றும் தனிப்பட்ட பயன்பாட்டிற்காக நம்பகமான, சிறந்த ஒலியமைப்புகளை உருவாக்கும் தனிப்பயன் ஆடியோ ஆம்ப்ளிஃபையர் தயாரிப்பு சேவை Gobi Audios.", "about.custom": "தனிப்பயன் உருவாக்கங்கள்", "about.custom.copy": "2.1, 5.1, ஸ்டீரியோ மற்றும் சப்-வூஃபர் ஆம்ப்ளிஃபையர்கள்.", "about.expertise": "தொழில்நுட்ப நிபுணத்துவம்", "about.expertise.copy": "இணைத்தல், சோதனை மற்றும் ஒலி அமைத்தல்.", "about.quality": "தரம் மற்றும் நம்பகத்தன்மை", "about.quality.copy": "பிராண்டட் பாகங்கள் மற்றும் முறையான தரச் சோதனை.",
        "contact.title": "தொடர்பு கொள்ளுங்கள்", "contact.copy": "உருவாக்கம், பழுது நீக்கம் அல்லது மேம்பாடு வேண்டுமா? Gobi Audios-ஐ தொடர்பு கொள்ளுங்கள்.", "contact.whatsapp": "WhatsApp-ல் பேசுங்கள்.", "contact.call": "விசாரணைக்கு அழைக்கவும்.", "contact.email": "மின்னஞ்சல் அனுப்புங்கள்.", "contact.location": "தமிழ்நாடு - 637408, இந்தியா",
        "form.title": "விசாரணை அனுப்புங்கள்", "form.name": "உங்கள் பெயர்", "form.phone": "தொலைபேசி எண்", "form.type": "விசாரணை வகையைத் தேர்ந்தெடுக்கவும்", "form.message": "உங்கள் செய்தி", "form.send": "செய்தி அனுப்பவும்", "form.21": "2.1 ஆம்ப்ளிஃபையர்", "form.51": "5.1 ஹோம் தியேட்டர்", "form.stereo": "ஸ்டீரியோ ஆம்ப்ளிஃபையர்", "form.subwoofer": "சப்-வூஃபர் ஆம்ப்ளிஃபையர்", "form.custom": "தனிப்பயன் ஆம்ப்ளிஃபையர்", "form.repair": "பழுது நீக்கம் மற்றும் சேவை", "form.other": "மற்றவை",
        "footer": "தனிப்பயன் ஆம்ப்ளிஃபையர் தயாரிப்பு",
    },
    hi: {
        "brand.tagline": "कस्टम एम्प्लीफायर असेंबली",
        "nav.home": "होम", "nav.showcase": "निर्माण", "nav.about": "हमारे बारे में", "nav.contact": "संपर्क", "nav.language": "भाषा",
        "hero.eyebrow": "बेहतर सुनने के अनुभव के लिए", "hero.title.first": "कस्टम ऑडियो", "hero.title.second": "एम्प्लीफायर असेंबली", "hero.tagline": "बनाएँ · अपग्रेड करें · मरम्मत", "hero.copy": "घर, स्टूडियो और मनोरंजन सेटअप के लिए कस्टम एम्प्लीफायर।", "hero.explore": "निर्माण देखें ↓", "hero.contact": "संपर्क करें",
        "feature.customBuild": "कस्टम निर्माण", "feature.customBuild.copy": "आपकी ज़रूरतों के अनुसार", "feature.service": "सेवा और अपग्रेड", "feature.service.copy": "बदलें · मरम्मत · सुधारें", "feature.quality": "गुणवत्तापूर्ण पुर्ज़े", "feature.quality.copy": "भरोसेमंद और जाँचे हुए",
        "showcase.title": "हमारे निर्माण", "showcase.subtitle": "हमारे कस्टम 2.1 और 5.1 एम्प्लीफायर देखें।", "showcase.all": "सभी", "showcase.bluetooth": "ब्लूटूथ स्पीकर",
        "build.21.title": "Gobi Audios 2.1 निर्माण", "build.21.copy": "कस्टम असेंबल किया गया ऑडियो सिस्टम", "build.51.title": "Gobi Audios 5.1 एम्प्लीफायर", "build.51.copy": "कस्टम 5.1 चैनल सिस्टम", "build.bluetooth.title": "Gobi Audios ब्लूटूथ स्पीकर", "build.bluetooth.copy": "कस्टम ब्लूटूथ स्पीकर निर्माण", "build.52.title": "Gobi Audios 5.2 निर्माण", "build.52.copy": "कस्टम 5.2 चैनल सिस्टम", "build.71.title": "Gobi Audios 7.1 निर्माण", "build.71.copy": "कस्टम 7.1 चैनल सिस्टम", "build.72.title": "Gobi Audios 7.2 निर्माण", "build.72.copy": "कस्टम 7.2 चैनल सिस्टम",
        "about.title": "Gobi Audios के बारे में", "about.copy": "Gobi Audios घर और निजी उपयोग के लिए भरोसेमंद और बेहतरीन ध्वनि वाले सिस्टम बनाने वाली कस्टम ऑडियो एम्प्लीफायर असेंबली सेवा है।", "about.custom": "कस्टम निर्माण", "about.custom.copy": "2.1, 5.1, स्टीरियो और सबवूफर एम्प्लीफायर।", "about.expertise": "तकनीकी विशेषज्ञता", "about.expertise.copy": "असेंबली, परीक्षण और ट्यूनिंग।", "about.quality": "गुणवत्ता और विश्वसनीयता", "about.quality.copy": "ब्रांडेड पुर्ज़े और उचित गुणवत्ता जाँच।",
        "contact.title": "संपर्क करें", "contact.copy": "निर्माण, मरम्मत या अपग्रेड चाहिए? Gobi Audios से संपर्क करें।", "contact.whatsapp": "WhatsApp पर बात करें।", "contact.call": "पूछताछ के लिए कॉल करें।", "contact.email": "हमें ईमेल करें।", "contact.location": "तमिलनाडु - 637408, भारत",
        "form.title": "पूछताछ भेजें", "form.name": "आपका नाम", "form.phone": "फ़ोन नंबर", "form.type": "पूछताछ का प्रकार चुनें", "form.message": "आपका संदेश", "form.send": "संदेश भेजें", "form.21": "2.1 एम्प्लीफायर", "form.51": "5.1 होम थिएटर", "form.stereo": "स्टीरियो एम्प्लीफायर", "form.subwoofer": "सबवूफर एम्प्लीफायर", "form.custom": "कस्टम एम्प्लीफायर", "form.repair": "मरम्मत और सेवा", "form.other": "अन्य",
        "footer": "कस्टम एम्प्लीफायर असेंबली",
    },
}

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: string) => string }
const LanguageContext = createContext<LanguageContextValue | null>(null)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>(() => {
        const saved = typeof window === "undefined" ? null : window.localStorage.getItem("gobi-language")
        return saved === "ta" || saved === "hi" ? saved : "en"
    })
    useEffect(() => window.localStorage.setItem("gobi-language", language), [language])
    const t = (key: string) => translations[language][key] ?? translations.en[key] ?? key
    return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
    const value = useContext(LanguageContext)
    if (!value) throw new Error("useLanguage must be used inside LanguageProvider")
    return value
}
