# 🚀 The Vibecoder Portfolio

![Vibecoder Aesthetic](https://img.shields.io/badge/Aesthetic-Y2K%20%2F%20Retro%20Arcade-000000?style=for-the-badge&logo=applemusic&logoColor=white)
![Tech Stack](https://img.shields.io/badge/Tech-Vanilla%20JS%20%7C%20HTML5%20%7C%20CSS3-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**The Vibecoder Portfolio** is a high-performance, single-page creative developer portfolio built with purely vanilla technologies (HTML, CSS, JavaScript). It embraces a unique **Dark Arcade & High-Fashion Y2K aesthetic**, blending Memphis geometric elements, kinetic typography, and smooth micro-interactions.

Designed specifically for AI Engineers, Mobile Developers, and Indie Hackers who want to stand out with a premium, slightly rebellious "vibecoder" identity.

---

## ✨ Key Features

- **🎨 Premium Y2K/Retro-Tech Aesthetic:** A carefully curated dark theme with vibrant accents, glassmorphism, and bold modern typography.
- **⚡ Blazing Fast Performance:** Zero heavy frameworks. Pure Vanilla JavaScript and CSS ensure instant load times and buttery smooth 60fps animations.
- **🖥️ Interactive Terminal CLI:** A custom-built, interactive command-line interface component for the contact section—allowing visitors to "hack" their way into sending you a message.
- **🪄 Micro-Animations & Motion:** Dynamic hover effects, smooth scrolling, and kinetic transitions that make the interface feel alive.
- **📱 Fully Responsive:** Carefully crafted layouts that look stunning on 4K monitors and mobile screens alike.

## 📁 Project Structure

```text
├── assets/          # Contains images, SVGs, and other media assets
├── css/             # Stylesheets (index.css with design system & tokens)
├── js/
│   ├── main.js       # Core logic, routing, and component initialization
│   ├── animations.js # Motion controls, intersection observers, and UI kinetics
│   └── terminal.js   # Logic for the interactive CLI contact feature
├── index.html       # The main entry point
└── .gitignore       # Untracked files configuration
```

## 🚀 How to Run Locally

Since this project doesn't rely on complex build steps or bundlers, getting it running is extremely simple:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/einzeinn/website_portofolio.git
   cd website_portofolio
   ```

2. **Run a local server:**
   - **Using VS Code:** Install the "Live Server" extension, right-click `index.html`, and select *Open with Live Server*.
   - **Using Python:**
     ```bash
     python -m http.server 8000
     ```
   - **Using Node.js (npx):**
     ```bash
     npx serve .
     ```

3. Open `http://localhost:8000` (or the port provided by your server) in your browser.

## 🛠️ Customization Guide

Want to use this template for your own portfolio? Awesome! Here's how to customize it:

1. **Change the Content:** Open `index.html` and replace the placeholder text with your own name, bio, and project descriptions.
2. **Update the Styling:** Open `css/index.css`. At the top of the file, you'll find CSS variables (Custom Properties) defining colors and fonts. Change these to quickly alter the entire theme.
3. **Swap Assets:** Replace the images inside the `assets/projects/` folder with screenshots of your own work. Ensure you keep the image sizes optimized for web.
4. **Terminal Commands:** Open `js/terminal.js` to modify the custom commands visitors can type, or to connect the contact form to a backend service like Formspree or EmailJS.

## 🤝 Contributing

This is a personal portfolio template, but suggestions, bug reports, and optimizations are always welcome! Feel free to open an issue or submit a Pull Request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Feel free to fork it, modify it, and use it for your own personal portfolio.
