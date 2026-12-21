import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';

const projects = [
    {
        key: 'project1',
        github: 'https://github.com/dilaraymercann/fsweb-s4-bonus-challenge-html-pizza',
        app: 'https://fsweb-s10g3-redux-watchlist-solutio-eight-mu.vercel.app/',
        image: '/projects/desktopContent1.png',
        color: { light: '#DDEEFE', dark: '#2D3235' },
    },
    {
        key: 'project2',
        github: 'https://github.com/dilaraymercann/fsweb-s8-challenge-pizza',
        app: 'https://fsweb-s10g2-redux-filmler-solution-sepia.vercel.app/movies',
        image: '/projects/desktopContent2.png',
        color: { light: '#D9F6F1', dark: '#495351' },
    },
];

const Projects = () => {
    const { darkMode } = useDarkMode();
    const { projectsTranslations } = useLanguage();
    const textColor = darkMode ? 'white' : '#0A0A14';
    const buttonSx = {
        color: textColor,
        fontFamily: 'Inter',
        fontSize: '0.8rem',
        minHeight: 44,
        '&:hover': { transform: 'scale(1.05)', backgroundColor: 'transparent' },
    };

    return (
        <div className={`px-4 py-10 md:py-16 text-center font-[Montserrat] ${darkMode ? 'bg-[#484148]' : 'bg-white'}`}>
            <h2 className={`text-2xl md:text-4xl ${darkMode ? 'text-white' : 'text-[#0A0A14]'}`}>{projectsTranslations.projects}</h2>
            <div className="mx-auto mt-8 md:mt-14 grid max-w-md md:max-w-4xl grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
                {projects.map((project) => (
                    <Card key={project.key} sx={{ display: 'flex', flexDirection: 'column', backgroundColor: project.color[darkMode ? 'dark' : 'light'] }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3 }, flexGrow: 1 }}>
                            <Typography variant="h5" component="h3" sx={{ fontFamily: 'Playfair Display', color: textColor, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
                                {projectsTranslations[project.key].label}
                            </Typography>
                            <Typography variant="body2" sx={{ fontFamily: 'Inter', mt: 3, color: textColor }}>
                                {projectsTranslations[project.key].value}
                            </Typography>
                            <div className="mt-4 flex flex-wrap justify-center gap-2">
                                {projectsTranslations[`${project.key}techs`].map((tech) => (
                                    <Typography key={tech} variant="caption" sx={{ fontFamily: 'Playfair Display', fontWeight: 'bold', minWidth: 64, px: 1.5, py: 0.5, backgroundColor: darkMode ? '#525252' : '#fff', color: darkMode ? 'white' : '#000', borderRadius: '0.8rem' }}>
                                        {tech}
                                    </Typography>
                                ))}
                            </div>
                        </CardContent>
                        <CardActions sx={{ justifyContent: 'space-around', flexWrap: 'wrap' }}>
                            <Button size="small" href={project.github} target="_blank" rel="noreferrer" sx={buttonSx}>
                                {projectsTranslations.viewGithub}
                            </Button>
                            <Button size="small" href={project.app} target="_blank" rel="noreferrer" sx={buttonSx} endIcon={<ArrowForwardIcon />}>
                                {projectsTranslations.goToApp}
                            </Button>
                        </CardActions>
                        <div className="relative w-full mb-4">
                            <img src="/projects/desktop.png" alt="" width="826" height="468" className="block w-full h-auto" />
                            <img src={project.image} alt={projectsTranslations[project.key].label} loading="lazy" className="absolute left-[15%] top-[5%] w-[70%] h-[77.5%] object-cover" />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Projects;
