import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Profile = () => {
    const { darkMode } = useDarkMode();
    const { profileTranslations } = useLanguage();
    const { profile } = profileTranslations;

    return (
        <div className={`relative px-4 py-10 md:py-16 text-center font-[Montserrat] ${darkMode ? 'bg-[#2A262B]' : 'bg-[#F4F4F4]'}`}>
            <div className="absolute w-20 h-20 md:w-30 md:h-30 rounded-full border-10 md:border-18 border-[#EA2678] -right-10 -top-10"></div>
            <h2 className={`text-2xl md:text-4xl ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{profileTranslations.title}</h2>
            <div className="mx-auto mt-8 md:mt-14 flex max-w-4xl flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
                <div className="relative w-full max-w-md">
                    <div className={`absolute -bottom-2 -right-2 w-full h-full ${darkMode ? 'bg-[#52525280]' : 'bg-[#8F8F8F]'} rounded-2xl`}></div>
                    <Card sx={{ borderRadius: 4, boxShadow: 3, position: 'relative', backgroundColor: darkMode ? '#525252' : '#ffffff' }}>
                        <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
                            <Typography
                                variant="h6"
                                component="h3"
                                sx={{ color: '#E92577', fontFamily: 'Playfair Display', mb: 2, textAlign: 'left', fontWeight: 300 }}
                            >
                                {profileTranslations.information}
                            </Typography>

                            {profile.map((item) => (
                                <div key={item.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 mb-3 text-left">
                                    <Typography sx={{ fontWeight: 'bold', fontFamily: 'Inter', fontSize: 13, color: darkMode ? 'white' : '#0A0A14' }}>
                                        {item.label}
                                    </Typography>
                                    <Typography sx={{ fontFamily: 'Inter', fontSize: 13, color: darkMode ? 'white' : '#0A0A14' }}>
                                        {item.value}
                                    </Typography>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
                <div className="w-full max-w-md text-left flex flex-col gap-4 px-2">
                    <div className="relative self-start">
                        <div className="absolute -left-4 top-4 w-20 h-4 bg-[#82BBFF] rounded-lg"></div>
                        <h3 className={`relative font-[Playfair_Display] text-xl ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{profileTranslations.aboutme}</h3>
                    </div>
                    <p className={`font-[Inter] text-sm leading-relaxed ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{profileTranslations.paragraph1}</p>
                    <p className={`font-[Inter] text-sm leading-relaxed ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{profileTranslations.paragraph2}</p>
                </div>
            </div>
        </div>
    );
};

export default Profile;