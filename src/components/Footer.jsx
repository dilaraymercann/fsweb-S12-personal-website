import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
    const { darkMode } = useDarkMode();
    const { footerTranslations } = useLanguage();
    return (
        <footer >
            <div className={`flex flex-col md:flex-row gap-6 md:gap-16 items-center justify-center px-6 py-12 md:py-20 font-[Inter] ${darkMode ? 'bg-[#484148]' : 'bg-white'}`}>
                <div className="relative text-center max-w-sm">
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-1 w-32 md:w-50 h-3 md:h-4 bg-[#82BBFF] rounded-md"></div>
                    <p className={`relative text-xl md:text-4xl ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{footerTranslations.title}</p>
                </div>
                <ul className="flex flex-wrap md:flex-col justify-center gap-x-6 [&_a]:inline-block [&_a]:py-2">
                    <li><a href="https://github.com/dilaraymercann" target="_blank" rel="noreferrer" className={darkMode ? 'text-[#7AAAFF]' : 'text-[#1769FF]'}>{footerTranslations.github}</a></li>
                    <li><a href="https://myportfolio-six-kappa-39.vercel.app/" target="_blank" rel="noreferrer" className={darkMode ? 'text-white' : 'text-[#0A0A14]'}>{footerTranslations.blog}</a></li>
                    <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className={darkMode ? 'text-[#5BB8F0]' : 'text-[#0077B5]'}>{footerTranslations.linkedin}</a></li>
                    <li><a href="https://mail.google.com/" target="_blank" rel="noreferrer" className={darkMode ? 'text-[#FF7BAA]' : 'text-[#AF0C48]'}>{footerTranslations.email}</a></li>
                </ul>
            </div>
        </footer >
    )
}

export default Footer;