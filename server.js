const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Sample Projects data
const projects = [
  {
    id: 1,
    title: "Dairy Website",
    description: "Modern landing page for a farm-fresh dairy business, showcasing healthy milk products, yogurt, and cheese.",
    image: "https://c8.alamy.com/comp/2D37XDB/dairy-products-landing-page-farm-milk-yogurt-cheese-vector-web-banner-2D37XDB.jpg",
    tags: ["React", "Tailwind", "Responsive"],
    github: "https://github.com/NikhilNishad06",
    demo: "https://dairy-frontend-kohl.vercel.app"
  },
  {
    id: 2,
    title: "E-Commerce",
    description: "Premium minimalist e-commerce platform with stripe integration and seamless UI.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGRJLrg2IbSugNhf-dPR7T9zrlmDjQ-miD9w&s",
    tags: ["React", "Bootstrap", "MongoDB"],
    github: "https://github.com/NikhilNishad06",
    demo: "https://nishadnishade-commerce.netlify.app/"
  },
  {
    id: 3,
    title: "Food Website",
    description: "Real-time collaborative social platform for creators to share ideas and projects.",
    image: "https://i.pinimg.com/originals/ff/4f/1d/ff4f1d84768b3743c5442574e589de6d.png",
    tags: ["React", "Bootstrap"],
    github: "https://github.com/NikhilNishad06",
    demo: "https://www-food-website.netlify.app/"
  }
];

// Sample Skills data
const skills = [
  { name: "Frontend", level: 90, items: ["React", "Next.js", "Typescript", "Tailwind"] },
  { name: "Backend", level: 85, items: ["Node.js", "Express", "PostgreSQL", "Mongoose"] },
  { name: "Design", level: 80, items: ["Figma", "UI/UX", "Adobe XD"] },
  { name: "Tools", level: 95, items: ["Git", "Render", "Vercel", "Ne  tlify"] }
];

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/skills', (req, res) => {
  res.json(skills);
});

app.get('/', (req, res) => {
  res.send('Portfolio API is running...');
});

// Contact Form Endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide all fields' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `New Message from Portfolio: ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, error: 'Failed to send message' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
