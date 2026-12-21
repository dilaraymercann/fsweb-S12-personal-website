import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/data.json';

const Skills = () => {
    const { darkMode } = useDarkMode();
    const { skillTranslations } = useLanguage();

    const skills = translations.skills.common.list;

    return (
        <>
            <div className={`relative px-4 py-10 md:py-16 text-center font-[Inter] ${darkMode ? 'bg-[#484148]' : 'bg-white'}`}>
                <div className={`absolute right-4 md:right-16 -top-8 md:-top-12 w-16 h-16 md:w-25 md:h-25 rounded-full border-10 md:border-18 ${darkMode ? 'border-[#525252]' : 'border-[#D9D9D9]'}`}></div>
                <div className="absolute bottom-6 -left-24 w-48 h-12 bg-[#525252] rounded-full hidden lg:block"></div>
                <h2 className={`text-2xl md:text-4xl ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{skillTranslations.title}</h2>
                <div className="mx-auto mt-8 md:mt-14 grid max-w-4xl grid-cols-3 md:grid-cols-6 gap-y-8 gap-x-4">
                    {skills.map((skill) => (
                        <div key={skill.name} className="flex flex-col items-center gap-2">
                            <img src={skill.icon} alt="" className="w-15 h-15 md:w-20 md:h-20 object-cover" />
                            <p className={`text-xs ${darkMode ? 'text-[#D9D9D9]' : 'text-[#777777]'}`}>{skill.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Skills;