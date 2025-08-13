import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';
import '../assets/styles/Contact.scss';
emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY!);

function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // validação simples
    const hasError = name.trim() === '' || email.trim() === '' || message.trim() === '';
    setNameError(name.trim() === '');
    setEmailError(email.trim() === '');
    setMessageError(message.trim() === '');
    if (hasError) return;

    try {
      setLoading(true);
    
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;      
    
      if (!serviceId || !templateId || !publicKey) {
        console.error({ serviceId, templateId, publicKey });
        alert('Configuração do EmailJS incompleta. Confira o arquivo .env e reinicie o npm start.');
        return;
      }
    
      // opcional: inicializar
      emailjs.init(publicKey);
    
      await emailjs.send(
        serviceId,
        templateId,
        { name, email, message, title: 'Contact Form' }
      );
    
      alert('Mensagem enviada com sucesso!');
      setName(''); setEmail(''); setMessage('');
      formRef.current?.reset();
    } catch (err) {
      console.error(err);
      alert('Falha ao enviar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>Got a project waiting to be realized? Let's collaborate and make it happen!</p>

          <Box
            component="form"
            ref={formRef}
            noValidate
            autoComplete="off"
            className="contact-form"
            onSubmit={sendEmail}
          >
            <div className="form-flex">
              <TextField
                required
                id="name"
                name="name"
                label="Your Name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                error={nameError}
                helperText={nameError ? 'Please enter your name' : ''}
              />

              <TextField
                required
                id="email"
                name="email" // IMPORTANTE: precisa bater com {{email}} do template
                label="Email / Phone"
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                helperText={emailError ? 'Please enter your email or phone number' : ''}
              />
            </div>

            <TextField
              required
              id="message"
              name="message" // IMPORTANTE: precisa bater com {{message}} do template
              label="Message"
              placeholder="Send me any inquiries or questions"
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={messageError}
              helperText={messageError ? 'Please enter the message' : ''}
            />

            <Button
              type="submit"
              variant="contained"
              endIcon={<SendIcon />}
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send'}
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;