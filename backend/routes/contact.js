import express from 'express';
import rateLimit from 'express-rate-limit';

const router = express.Router();

// Contact form rate limiting - more restrictive
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 contact form submissions per windowMs
  message: {
    success: false,
    error: 'Too many contact form submissions. Please try again later.'
  }
});

// Validation middleware
const validateContactForm = (req, res, next) => {
  const { name, email, message } = req.body;
  
  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please fill in all required fields (name, email, message)'
    });
  }
  
  // Email validation (basic)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address'
    });
  }
  
  // Length validation
  if (name.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Name must be less than 100 characters'
    });
  }
  
  if (message.length > 1000) {
    return res.status(400).json({
      success: false,
      error: 'Message must be less than 1000 characters'
    });
  }
  
  next();
};

// POST contact form
router.post('/', contactLimiter, validateContactForm, async (req, res) => {
  try {
    const { name, email, message, phone, subject } = req.body;
    
    // For now, we'll just log the contact form data
    // In production, you'd want to send this via email service like Nodemailer
    const contactData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      phone: phone?.trim() || null,
      subject: subject?.trim() || 'New Contact Form Submission',
      timestamp: new Date().toISOString(),
      ip: req.ip
    };
    
    console.log('📧 New Contact Form Submission:');
    console.log('=====================================');
    console.log(`Name: ${contactData.name}`);
    console.log(`Email: ${contactData.email}`);
    console.log(`Phone: ${contactData.phone || 'Not provided'}`);
    console.log(`Subject: ${contactData.subject}`);
    console.log(`Message: ${contactData.message}`);
    console.log(`Timestamp: ${contactData.timestamp}`);
    console.log('=====================================');
    
    // TODO: Implement email sending with Nodemailer
    // await sendContactEmail(contactData);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    res.status(200).json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
      data: {
        id: Date.now().toString(),
        timestamp: contactData.timestamp
      }
    });
    
  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process your message. Please try again later.'
    });
  }
});

// GET contact info (for displaying on contact page)
router.get('/info', (req, res) => {
  res.json({
    success: true,
    data: {
      email: 'info@dcreation.ca',
      phone: '+1 (555) 123-4567',
      address: '123 Design Street, Toronto, ON M5V 3A8',
      hours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: '10:00 AM - 4:00 PM',
        sunday: 'Closed'
      },
      social: {
        instagram: 'https://instagram.com/dcreation',
        facebook: 'https://facebook.com/dcreation',
        linkedin: 'https://linkedin.com/company/dcreation'
      }
    }
  });
});

export default router;
