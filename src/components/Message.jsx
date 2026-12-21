import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import HistoryIcon from '@mui/icons-material/History';
import Button from '@mui/material/Button';
import { useMessage } from '../contexts/MessageContext';
import { useForm } from 'react-hook-form';
import usePostRequest from '../hooks/usePostRequest';
import { useLanguage } from '../contexts/LanguageContext';
import MessageHistory from './MessageHistory';

const Message = () => {
    const { handleSend, open, setOpen, messages, setHistoryOpen } = useMessage();
    const { loading, postData } = usePostRequest('https://reqres.in/api/workintech');
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { messageTranslations, language } = useLanguage();
    const t = (trText, enText) => (language === 'en' ? enText : trText);

    const onSubmit = (data) => {
        postData(data, () => {
            handleSend(data);
            setOpen(false);
            setTimeout(() => reset(), 300);
        }, {
            success: t('Mesajınız başarıyla gönderildi!', 'Your message was sent!'),
            error: t('Bir hata oluştu, tekrar deneyin.', 'Something went wrong, please try again.'),
        });
    };

    return (
        <>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="sm"
                PaperProps={{ sx: { m: { xs: 1.5, sm: 4 }, width: { xs: 'calc(100% - 24px)', sm: 'calc(100% - 64px)' } } }}
            >
                <DialogTitle
                    sx={{
                        fontFamily: 'Inter',
                        fontSize: { xs: 14, md: 16 },
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' },
                        justifyContent: 'space-between',
                        gap: 1
                    }}
                >
                    {messageTranslations.title}
                    {messages.length > 0 && (
                        <Button
                            size="small"
                            startIcon={<HistoryIcon />}
                            onClick={() => { setHistoryOpen(true); }}
                            sx={{ fontFamily: 'Inter', fontSize: { xs: '0.65rem', md: '0.75rem' }, color: '#777777' }}
                        >
                            {messageTranslations.previous}
                        </Button>
                    )}
                </DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, px: { xs: 2, sm: 3 } }}>
                    <TextField
                        label={messageTranslations.name}
                        size="small"
                        fullWidth
                        sx={{ mt: 1 }}
                        InputLabelProps={{ style: { fontSize: '0.8rem' } }}
                        {...register('name', { required: t('Ad zorunludur', 'Name is required') })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />
                    <TextField
                        label={messageTranslations.email}
                        type="email"
                        size="small"
                        fullWidth
                        InputLabelProps={{ style: { fontSize: '0.8rem' } }}
                        {...register('email', {
                            required: t('E-posta zorunludur', 'Email is required'),
                            pattern: { value: /^\S+@\S+$/i, message: t('Geçerli bir e-posta girin', 'Enter a valid email') }
                        })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                    />
                    <TextField
                        label={messageTranslations.message}
                        multiline
                        rows={4}
                        fullWidth
                        InputLabelProps={{ style: { fontSize: '0.8rem' } }}
                        {...register('message', { required: t('Mesaj zorunludur', 'Message is required') })}
                        error={!!errors.message}
                        helperText={errors.message?.message}
                    />
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
                    <Button
                        onClick={() => { setOpen(false); setTimeout(() => reset(), 300); }}
                        startIcon={<CloseIcon />}
                        sx={{ color: '#777777', fontFamily: 'Inter', fontSize: { xs: '0.7rem', md: '0.875rem' }, '&:hover': { backgroundColor: 'transparent' } }}
                    >
                        {messageTranslations.close}
                    </Button>
                    <Button
                        variant="contained"
                        endIcon={<SendIcon />}
                        onClick={handleSubmit(onSubmit)}
                        disabled={loading}
                        sx={{ backgroundColor: '#E92577', fontFamily: 'Inter', fontSize: { xs: '0.7rem', md: '0.875rem' }, '&:hover': { backgroundColor: '#c41e66' } }}
                    >
                        {loading ? messageTranslations.sending : messageTranslations.send}
                    </Button>
                </DialogActions>
            </Dialog>
            <MessageHistory />
        </>
    );
};

export default Message;