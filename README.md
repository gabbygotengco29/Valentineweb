# Valentine's Day Ask-Out Website 💕

A beautiful, interactive React application to ask someone to be your Valentine on February 14th!

## Features

✨ **Beautiful Design** - Modern, responsive UI with Tailwind CSS
❤️ **Interactive Elements** - Animated hearts and floating decorations
🎉 **Success Screen** - Celebratory page after acceptance
📱 **Mobile Responsive** - Looks great on all devices
⚡ **Fast Performance** - Built with Vite for optimal speed

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd valentine-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect the settings and deploy

### Option 3: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project" 
3. Connect your GitHub/GitLab account
4. Select this repository
5. Click "Deploy"

The `vercel.json` file is already configured for automatic deployment!

## Customization

### Change the Message

Edit [src/components/ValentineCard.jsx](src/components/ValentineCard.jsx) and modify the message text:

```jsx
<p className="text-base md:text-lg leading-relaxed">
  I think you're amazing and I'd love to spend Valentine's Day with you. 
  Would you like to be my valentine?
</p>
```

### Change Colors

Edit [tailwind.config.js](tailwind.config.js) to customize the color scheme.

### Add Your Name

Update the success message in [src/components/SuccessScreen.jsx](src/components/SuccessScreen.jsx)

## Project Structure

```
valentine-app/
├── src/
│   ├── components/
│   │   ├── ValentineCard.jsx    # Main ask-out card
│   │   └── SuccessScreen.jsx    # Success celebration page
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── vercel.json                 # Vercel deployment config
└── README.md                   # This file
```

## Features Explained

### Interactive "No" Button
The "No" button runs away when you hover over it - playful and fun!

### Animated Hearts
Hearts float around the background for a romantic touch.

### Success Animation
When accepted, confetti hearts fall from the top with a celebration screen.

### Responsive Design
Works perfectly on mobile, tablet, and desktop screens.

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **JavaScript (ES6+)** - Modern JavaScript

## License

Feel free to use, modify, and share! Good luck with your Valentine! 💕

---

Made with ❤️ for Valentine's Day
