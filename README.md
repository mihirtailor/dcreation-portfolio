# DCreation Portfolio

A modern, responsive website for a design and print business built with **Angular 17** and **Node.js + Express**.

## 🚀 Features

- **Modern Angular 17** frontend with standalone components
- **Node.js + Express** backend with RESTful API
- **Angular Material** for professional UI components
- **Responsive design** that works on all devices
- **Gallery with modal/lightbox** functionality
- **Contact form** with backend integration
- **Professional design** with smooth animations
- **SEO-friendly** with proper meta tags and routing

## 🏗️ Architecture

### Frontend (Angular 17)
- **Pages**: Home, About, Gallery, Services, Contact
- **Components**: Header, Footer, Gallery Modal
- **Services**: API service for backend communication
- **Styling**: SCSS with CSS custom properties and Angular Material
- **Routing**: Lazy-loaded routes for optimal performance

### Backend (Node.js + Express)
- **API Endpoints**:
  - `GET /api/gallery` - Fetch gallery items
  - `GET /api/gallery/:id` - Fetch single gallery item
  - `POST /api/contact` - Submit contact form
- **Static file serving** for Angular build
- **CORS enabled** for development
- **Error handling** middleware

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dcreation-portfolio
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Development mode**
   ```bash
   # Terminal 1: Start backend server
   npm run dev

   # Terminal 2: Start Angular dev server
   cd frontend
   npm start
   ```

5. **Visit the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000

### Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 📝 API Documentation

### Gallery API

#### Get All Gallery Items
```
GET /api/gallery
Query Parameters:
  - category (optional): Filter by category
Response: Array of gallery items
```

#### Get Single Gallery Item
```
GET /api/gallery/:id
Response: Single gallery item object
```

### Contact API

#### Submit Contact Form
```
POST /api/contact
Body: {
  name: string,
  email: string,
  phone?: string,
  message: string
}
Response: Success/error message
```

## 🎨 Customization

### Colors & Branding
Update CSS custom properties in `/frontend/src/styles.scss`:
```scss
:root {
  --primary-color: #1E88E5;
  --primary-dark: #1565C0;
  --primary-light: #42A5F5;
  // ... other colors
}
```

### Gallery Content
Update gallery data in `/server.js` in the `galleryData` array:
```javascript
const galleryData = [
  {
    id: 1,
    title: "Your Project Title",
    category: "Business Cards",
    description: "Project description",
    imageUrl: "https://your-image-url.jpg",
    thumbnailUrl: "https://your-thumbnail-url.jpg"
  }
  // ... more items
];
```

### Contact Information
Update contact details in:
- `/frontend/src/app/components/footer/footer.component.ts`
- `/frontend/src/app/pages/contact/contact.component.ts`

## 🚢 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `frontend/dist/dcreation-portfolio`
4. Deploy!

### Render
1. Connect your repository to Render
2. Set build command: `npm install && npm run build`
3. Set start command: `npm start`
4. Deploy!

### Manual Deployment
1. Build the project: `npm run build`
2. Upload files to your server
3. Set up environment variables
4. Start with `npm start`

## 📁 Project Structure

```
dcreation-portfolio/
├── frontend/                 # Angular 17 application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/   # Reusable components
│   │   │   ├── pages/        # Page components
│   │   │   ├── services/     # Angular services
│   │   │   └── ...
│   │   ├── assets/           # Static assets
│   │   └── styles.scss       # Global styles
│   ├── angular.json
│   ├── package.json
│   └── ...
├── server.js                 # Express server
├── package.json              # Backend dependencies
└── README.md
```

## 🔧 Scripts

```bash
# Backend
npm start          # Start production server
npm run dev        # Start development server with nodemon

# Frontend (run from /frontend directory)
npm start          # Start Angular dev server
npm run build      # Build for production
npm test           # Run tests
npm run lint       # Run linter

# Full stack
npm run build      # Build frontend from root
npm run postinstall # Install frontend deps and build
```

## 🌟 Key Features Breakdown

### Home Page
- Hero section with call-to-action
- Company introduction
- Featured work showcase
- Professional design with animations

### Gallery Page
- Responsive grid layout
- Category filtering
- Modal/lightbox for detailed view
- Smooth hover effects

### Services Page
- Service cards with pricing
- Process explanation
- Benefits section
- Clear call-to-actions

### Contact Page
- Contact form with validation
- Business information
- FAQ section
- Social media links

### About Page
- Company story
- Team member profiles
- Company values
- Professional presentation

## 🎯 SEO & Performance

- **Meta tags** for social sharing
- **Lazy loading** for images
- **Route-based code splitting**
- **Optimized images** with proper alt tags
- **Semantic HTML** structure
- **Fast loading** with Angular optimizations

## 📱 Mobile Responsive

- **Breakpoints**: 768px (tablet), 480px (mobile)
- **Flexible grid** layouts
- **Touch-friendly** navigation
- **Optimized images** for different screen sizes
- **Mobile-first** approach

## 🛡️ Security

- **Helmet.js** for security headers
- **Input validation** on forms
- **CORS** configuration
- **Error handling** without exposing internals

## 📞 Support

For questions or issues:
- Email: info@dcreation.ca
- Phone: +1 (416) 123-4567

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ for DCreation - Professional Design & Print Services