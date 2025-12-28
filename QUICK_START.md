# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to `http://localhost:5173`

That's it! Your portfolio is now running locally.

---

## 📝 Before You Deploy - Update These:

### 1. Personal Information
- **Hero Section** (`src/components/Hero.vue`): Update name, title, social links
- **About Section** (`src/components/About.vue`): Update bio and stats
- **Contact Section** (`src/components/Contact.vue`): Update email and social links

### 2. Projects
- **Projects Section** (`src/components/Projects.vue`): Replace with your actual projects

### 3. Skills
- **Skills Section** (`src/components/Skills.vue`): Update with your skills

### 4. Footer
- **Footer** (`src/components/Footer.vue`): Update social links

---

## 🌐 Deploy to Vercel (Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy" (settings are auto-detected!)

## 🌐 Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

## 🎨 Customization Tips

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Fonts**: Update font imports in `index.html`
- **Animations**: Modify GSAP animations in component files
- **Icons**: Browse [Font Awesome icons](https://fontawesome.com/icons) and update in `src/main.js`

---

Need help? Check the full README.md for detailed instructions!

