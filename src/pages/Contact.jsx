import React, { useState, useEffect } from 'react';
import { TextField, IconButton, CircularProgress, Alert } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import emailjs from '@emailjs/browser';
import SEO from '../components/SEO';

function Contact() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [alertInfo, setAlertInfo] = useState({ show: false, type: '', message: '' });

  // Replace with your EmailJS credentials
  const SERVICE_ID = "service_umzklmw";
  const TEMPLATE_ID = "template_3j36wvt";
  const PUBLIC_KEY = "-hUqkKo1uy3dmBlgH";

  // Initialize EmailJS when component mounts
  useEffect(() => {
    emailjs.init(PUBLIC_KEY);
    console.log("EmailJS initialized with public key:", PUBLIC_KEY);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setAlertInfo({ show: false, type: '', message: '' });

    // Log form data being sent
    console.log("Attempting to send email with following data:");
    console.log("Service ID:", SERVICE_ID);
    console.log("Template ID:", TEMPLATE_ID);
    console.log("Form Data:", {
      user_name: userName,
      user_email: userEmail,
      message: message,
    });

    // Send form data to EmailJS
    emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        user_name: userName,
        user_email: userEmail,
        message: message,
        to_email: "info@enter-computers.co.uk", // Add recipient email explicitly
      },
      PUBLIC_KEY
    )
    .then(
      (result) => {
        console.log("EmailJS Success:", result);
        console.log("Status:", result.status);
        console.log("Text:", result.text);
        
        setAlertInfo({
          show: true,
          type: 'success',
          message: 'Message sent successfully! We will get back to you soon.'
        });
        
        // Clear fields
        setUserName("");
        setUserEmail("");
        setMessage("");
        setLoading(false);
      },
      (error) => {
        console.error("EmailJS Error:", error);
        console.error("Error Text:", error.text);
        console.error("Full Error Object:", JSON.stringify(error, null, 2));
        
        setAlertInfo({
          show: true,
          type: 'error',
          message: `Failed to send message: ${error.text || 'Unknown error occurred'}`
        });
        setLoading(false);
      }
    );
  };

  return (
    <>
      <SEO 
        title="Contact Us - Computer Repair Gravesend"
        description="Contact Enter Computers for computer repair in Gravesend. Located at 203 Parrock Street. Call 01474 533808 or email for fast service."
        keywords="contact computer repair, Gravesend computer shop address, IT support contact"
        canonical="/contact"
      />
      <div
        className="contact-page"
      style={{
        backgroundImage: 'url("/contact-image.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      {/* Dark overlay for readability */}
      <div
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.9)',
          minHeight: '100vh',
          padding: '100px 0 50px',
        }}
      >
        <div className="container">
          <h1 className="text-center mb-5 animate-fadeInUp">Contact Us</h1>
          
          {/* Contact Info Cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="glass-effect p-4 h-100 text-center animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                <div className="mb-3" style={{ fontSize: '3rem' }}>📍</div>
                <h5>Visit Us</h5>
                <p className="mb-0" style={{ color: '#E0E0E0' }}>203 Parrock Street<br />Gravesend, Kent<br />DA12 1EW</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="glass-effect p-4 h-100 text-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                <div className="mb-3" style={{ fontSize: '3rem' }}>📞</div>
                <h5>Call Us</h5>
                <p className="mb-0" style={{ color: '#E0E0E0' }}>
                  <a href="tel:01474533808" className="text-decoration-none text-primary">01474 533808</a>
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="glass-effect p-4 h-100 text-center animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                <div className="mb-3" style={{ fontSize: '3rem' }}>✉️</div>
                <h5>Email Us</h5>
                <p className="mb-0" style={{ color: '#E0E0E0' }}>
                  <a href="mailto:info@enter-computers.co.uk" className="text-decoration-none text-primary">info@enter-computers.co.uk</a>
                </p>
              </div>
            </div>
          </div>

          {/* Alert Messages */}
          {alertInfo.show && (
            <Alert 
              severity={alertInfo.type} 
              onClose={() => setAlertInfo({ show: false, type: '', message: '' })}
              sx={{ mt: 2, maxWidth: '600px' }}
            >
              {alertInfo.message}
            </Alert>
          )}

          {/* Query Form using Material UI */}
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="modern-card glass-effect p-5 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                <h3 className="text-center mb-4">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="modern-form">
                  {/* Name Field */}
                  <TextField
                    label="Your Name"
                    variant="outlined"
                    fullWidth
                    required
                    value={userName}
                    name="user_name"
                    onChange={(e) => setUserName(e.target.value)}
                    sx={{
                      mb: 3,
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                          borderWidth: '2px',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: 'var(--primary-red)',
                        },
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      },
                      '& .MuiOutlinedInput-input': {
                        color: '#fff',
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'var(--primary-red)',
                      },
                    }}
                  />

                  {/* Email Field */}
                  <TextField
                    label="Your Email"
                    variant="outlined"
                    type="email"
                    fullWidth
                    required
                    value={userEmail}
                    name="user_email"
                    onChange={(e) => setUserEmail(e.target.value)}
                    sx={{
                      mb: 3,
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                          borderWidth: '2px',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: 'var(--primary-red)',
                        },
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      },
                      '& .MuiOutlinedInput-input': {
                        color: '#fff',
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'var(--primary-red)',
                      },
                    }}
                  />

                  {/* Message Field */}
                  <TextField
                    label="Enter your query"
                    variant="outlined"
                    multiline
                    rows={4}
                    fullWidth
                    required
                    value={message}
                    name="message"
                    onChange={(e) => setMessage(e.target.value)}
                    sx={{
                      mb: 3,
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                          borderWidth: '2px',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: 'var(--primary-red)',
                        },
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      },
                      '& .MuiOutlinedInput-input': {
                        color: '#fff',
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'var(--primary-red)',
                      },
                    }}
                  />
                  
                  {/* Submit Button */}
                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn-modern btn-primary"
                      disabled={loading || !userName || !userEmail || !message}
                      style={{ minWidth: '200px' }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        <>
                          <SendIcon className="me-2" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Contact;
