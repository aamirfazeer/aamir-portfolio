# Aamir's Portfolio Website

A modern, responsive portfolio website built with Vue 3, Tailwind CSS, GSAP animations, and Font Awesome icons.

## 🚀 Features

- **Modern Design**: Beautiful, responsive UI with gradient effects
- **Smooth Animations**: GSAP-powered scroll animations and transitions
- **Fully Responsive**: Works perfectly on all devices (mobile, tablet, desktop)
- **Fast Performance**: Optimized with Vite for lightning-fast builds
- **SEO Friendly**: Semantic HTML structure
- **Easy to Customize**: Well-organized component structure

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager

## 🛠️ Installation & Setup

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies including:
- Vue 3
- Vite
- Tailwind CSS
- GSAP
- Font Awesome

### Step 2: Start Development Server

Run the development server:

```bash
npm run dev
```

The portfolio will be available at `http://localhost:5173`

### Step 3: Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Step 4: Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
aamir-portfolio/
├── index.html              # Main HTML file
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── .gitignore             # Git ignore file
├── README.md              # This file
└── src/
    ├── main.js            # Vue app entry point
    ├── style.css          # Global styles and Tailwind imports
    ├── App.vue            # Main app component
    └── components/
        ├── Navbar.vue     # Navigation bar
        ├── Hero.vue       # Hero section
        ├── About.vue      # About section
        ├── Skills.vue     # Skills section
        ├── Projects.vue   # Projects showcase
        ├── Contact.vue    # Contact form
        └── Footer.vue     # Footer
```

## 🎨 Customization Guide

### 1. Update Personal Information

#### Hero Section (`src/components/Hero.vue`)
- Change name, title, and description
- Update social media links in the `socialLinks` array

#### About Section (`src/components/About.vue`)
- Modify the about text
- Update statistics (projects, experience, clients)
- Replace the placeholder image/avatar

#### Contact Section (`src/components/Contact.vue`)
- Update email address
- Change social media links
- Modify contact information

### 2. Update Skills

Edit `src/components/Skills.vue`:
- Modify the `skills` array
- Add/remove skill categories
- Update technologies for each skill

### 3. Update Projects

Edit `src/components/Projects.vue`:
- Modify the `projects` array
- Add your own projects with:
  - Title
  - Description
  - Technologies used
  - GitHub and demo links
  - Emoji or image

### 4. Customize Colors

Edit `tailwind.config.js` to change the color scheme:
- Modify the `primary` color palette
- Update gradient colors in components

### 5. Update Navigation

Edit `src/components/Navbar.vue`:
- Modify the `menuItems` array to add/remove navigation links

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect Vue and configure settings
   - Click "Deploy"

3. **Deploy via CLI**:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Install Netlify CLI** (optional):
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy via Netlify Dashboard**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Deploy via CLI**:
   ```bash
   netlify deploy --prod
   ```

### Build Settings for Both Platforms

- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 16.x or higher

## 📝 Environment Variables (Optional)

If you need to use environment variables:

1. Create a `.env` file in the root directory
2. Add your variables:
   ```
   VITE_API_URL=your_api_url
   VITE_CONTACT_EMAIL=your_email@example.com
   ```
3. Access in code: `import.meta.env.VITE_API_URL`

## 🎯 Key Technologies Used

- **Vue 3**: Progressive JavaScript framework
- **Vite**: Next-generation frontend build tool
- **Tailwind CSS**: Utility-first CSS framework
- **GSAP**: Professional-grade animation library
- **Font Awesome**: Icon library
- **PostCSS**: CSS processing tool

## 🔧 Troubleshooting

### Port Already in Use
If port 5173 is busy, Vite will suggest another port. Or specify one:
```bash
npm run dev -- --port 3000
```

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

### Font Awesome Icons Not Showing
- Ensure icons are imported in `src/main.js`
- Check that icon names match Font Awesome icon names

## 📚 Additional Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [GSAP Documentation](https://greensock.com/docs/)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [Vite Documentation](https://vitejs.dev/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Made with ❤️ using Vue 3, Tailwind CSS, and GSAP**

