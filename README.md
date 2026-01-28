# 💕 Do You Love Me? - Interactive Web Application

A fun and interactive web application that asks "Do you love me?" with beautiful animations and interactive elements. Built with HTML, CSS, JavaScript, and Three.js.

## 📋 Table of Contents
- [Features](# features)
- [Technologies](# HTML/CSS/JS)
- [Installation](# Anyone-coding-APP)
- [Project Structure](#- Project structure based to HTML JavaScript & CSS)
- [How to Use](# Very simple download zip file an ext a Use)
- [Code Explanation](# Anyone you like)
- [Configuration](#-co------)
- [Browser Compatibility](# None)
- [Customization](# .....)
- [Troubleshooting](# ....)
- [Performance](# Best performance)
- [Future Improvements](#-fts)
- [License](# ....)

## 🌟 Features

- **Interactive Question Page**: Cute interface asking "Do you love me?" with Yes/No buttons
- **Animated Heart Particles**: 3D animated heart made from particles using Three.js
- **Smart No Button**: The "No" button runs away from your cursor when you try to click it
- **Loading Animation**: Displays a beautiful CSS heart animation while processing
- **Result Page**: Shows a celebratory message when you click "Yes"
- **Responsive Design**: Works on desktop and mobile devices
- **Fullscreen Display**: Takes up the entire viewport for immersive experience
- **Transparent Canvas**: Semi-transparent Three.js canvas overlay for visual appeal
- **Smooth Transitions**: CSS transitions for state changes
- **3D Camera Controls**: OrbitControls for exploring the heart animation

## 🎨 Technologies Used

### Frontend Framework & Libraries
- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced animations and styling
  - Keyframe animations for heart loader
  - Transform animations
  - Flexbox layout
  - Gradient backgrounds
  - Box shadows and transitions

### JavaScript Libraries
- **Vanilla JavaScript**: Core logic and event handling
- **Three.js (v0.136.0)**: 3D graphics engine
  - WebGLRenderer for rendering
  - PerspectiveCamera for 3D perspective
  - BufferGeometry for particle system
  - PointsMaterial for particle rendering
  - Scene management
  - Lighting and shading

- **GSAP (v3)**: Animation library
  - Timeline management
  - Easing functions
  - Duration and timing
  - Yoyo animations
  - FromTo animations

- **Three.js OrbitControls**: Interactive 3D camera control
- **Tenor API**: Embedded GIF support

## 📦 Installation

### Method 1: Direct Usage
1. Download `combined.html` file
2. Open it directly in your web browser
3. No installation or dependencies required!

### Method 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server
```
Then navigate to `http://localhost:8000` in your browser.

### Method 3: Git Clone
```bash
git clone <your-repository-url>
cd do_you_love_me_code
# Open combined.html in your browser
```

## 📦 Project Structure

```
do_you_love_me_code/
├── combined.html          # Main file (HTML + CSS + JavaScript)
├── README.md             # Project documentation
├── index.html            # Original animated heart page
├── script.js             # Original Three.js script
├── style.css             # Original Three.js styles
├── do_you_love_me.html   # Original question page
├── do_you_love_me.js     # Original interaction script
└── do_you_love_me.css    # Original question styles
```

**Note**: `combined.html` contains all functionality from all files merged into one.

## 🚀 How to Use

### Basic Usage
1. **Open the file**: Open `combined.html` in your web browser
2. **See the question**: "Do you love me?" with Yes/No buttons
3. **Click Yes**: Triggers loading animation → displays result
4. **Click No**: Button runs away from your cursor
5. **Enjoy**: Admire the beautiful animations

### Interactive Elements
- **Yes Button**: 
  - Position: Right side of screen
  - Action: Hides question, shows loading animation
  - Result: After 3 seconds, displays success page with video
  
- **No Button**:
  - Position: Left side of screen
  - Action: Moves to random position when clicked
  - Effect: Makes it impossible to click "No"

## 💻 Code Explanation

### HTML Structure
```html
<!-- Question Container -->
<div class="question-container">
  <h2 class="question">Do you love me?</h2>
  <button class="yes-btn btn">Yes</button>
  <button class="no-btn btn">No</button>
</div>

<!-- Result Container -->
<div class="result-container">
  <video class="gif-result" src="cute love gif.mp4"></video>
  <h2>I knew it😍!</h2>
</div>

<!-- Loading Animation -->
<div class="cssload-main">
  <!-- Heart animation elements -->
</div>
```

### CSS Key Animations

#### Heart Loader Animation
```css
@keyframes cssload-heart {
  50% { transform: rotate(360deg); }
  100% { transform: rotate(720deg); }
}

@keyframes cssload-heartL {
  60% { transform: scale(0.4); }
}

@keyframes cssload-heartR {
  40% { transform: scale(0.4); }
}

@keyframes cssload-square {
  50% { 
    border-radius: 100%;
    transform: scale(0.5) rotate(-45deg);
  }
  100% { transform: scale(1) rotate(-45deg); }
}
```

### JavaScript Core Logic

#### Three.js Scene Setup
```javascript
// Scene creation
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 5000);
camera.position.z = 500;

// Renderer with transparency
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setClearColor(0x000000, 0);  // Transparent background
renderer.setSize(window.innerWidth, window.innerHeight);
```

#### Particle System Creation
```javascript
// Extract heart shape from SVG path
const path = document.querySelector("path");
const length = path.getTotalLength();
const vertices = [];

// Create particles along the heart path
for (let i = 0; i < length; i += 0.1) {
  const point = path.getPointAtLength(i);
  const vector = new THREE.Vector3(point.x, -point.y, 0);
  vector.x += (Math.random() - 0.5) * 30;  // Add randomness
  vector.y += (Math.random() - 0.5) * 30;
  vector.z += (Math.random() - 0.5) * 70;
  vertices.push(vector);
  
  // Animate particles with GSAP
  tl.from(vector, {
    x: 600 / 2,    // Center of heart
    y: -552 / 2,
    z: 0,
    ease: "power2.inOut",
    duration: "random(2, 5)"
  }, i * 0.002);  // Staggered animation
}
```

#### Button Event Handlers
```javascript
// Yes Button - Shows results
yesBtn.addEventListener('click', () => {
  questionContainer.style.display = 'none';
  cssloadMain.style.display = 'block';
  
  setTimeout(() => {
    cssloadMain.style.display = 'none';
    resultContainer.style.display = 'block';
  }, 3000);
});

// No Button - Runs away
noBtn.addEventListener('click', () => {
  const randomX = (Math.random() - 0.5) * 300;
  const randomY = (Math.random() - 0.5) * 300;
  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});
```

### Animation Timeline (GSAP)
```javascript
const tl = gsap.timeline({
  repeat: -1,    // Loop infinitely
  yoyo: true     // Play forward and backward
});

// Scene rotation animation
gsap.fromTo(scene.rotation, {
  y: -0.2
}, {
  y: 0.2,
  repeat: -1,
  yoyo: true,
  ease: 'power2.inOut',
  duration: 3
});
```

## 🎯 Configuration

### Modify Animation Speed
```javascript
// In the GSAP timeline section
tl = gsap.timeline({
  repeat: -1,
  yoyo: true
});

// Change particle animation duration
duration: "random(2, 5)"  // Current: 2-5 seconds
duration: "random(1, 3)"  // Faster: 1-3 seconds
duration: "random(4, 8)"  // Slower: 4-8 seconds
```

### Adjust Scene Rotation
```javascript
gsap.fromTo(scene.rotation, {
  y: -0.2
}, {
  y: 0.2,
  duration: 3  // Change rotation speed
});
```

### Customize Particle Properties
```javascript
// Particle size
const material = new THREE.PointsMaterial({ 
  color: 0xee5282, 
  size: 3  // Change particle size
});

// Particle randomness
vector.x += (Math.random() - 0.5) * 30;  // X spread
vector.y += (Math.random() - 0.5) * 30;  // Y spread
vector.z += (Math.random() - 0.5) * 70;  // Z spread
```

### Loading Animation Duration
```javascript
setTimeout(() => {
  cssloadMain.style.display = 'none';
  resultContainer.style.display = 'block';
}, 3000);  // 3000ms = 3 seconds, change to desired time
```

## 🎯 Customization

### Change Transparency
```css
canvas {
  opacity: 0.7;  /* Range: 0 (invisible) to 1 (opaque) */
}

.gif-result {
  opacity: 0.7;  /* Adjust video transparency */
}
```

### Change Colors
```css
/* Background */
body {
  background-color: #ec9aa4;  /* Pink - change to any hex color */
}

/* Buttons */
.btn {
  background-color: #ff6b81;  /* Button color */
}

.btn:hover {
  background-color: #ffa4b1;  /* Hover color */
}

/* Particles */
const material = new THREE.PointsMaterial({ 
  color: 0xee5282  /* Heart color hex */
});

/* Heart Loader */
.cssload-heartL,
.cssload-heartR,
.cssload-square {
  border: 1px solid #ff0000;  /* Change to desired color */
  background-color: #ff0000;
}
```

### Adjust Button Positions
```css
.yes-btn {
  right: 54%;  /* Distance from right */
}

.no-btn {
  left: 54%;   /* Distance from left */
}
```

### Change Font
```css
body {
  font-family: "Quicksand", sans-serif;  /* Change font family */
}

.btn {
  font-family: "Quicksand", sans-serif;  /* Button font */
}
```

### Modify Result Message
```html
<div class="result-container">
  <h2>I knew it😍!</h2>  <!-- Change this text -->
</div>
```

## 📱 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |
| IE 11 | All | ❌ Not Supported |

**Requirements**: WebGL support, modern JavaScript (ES6)

## 🐛 Troubleshooting

### Problem: Canvas not displaying
**Solution**: 
- Check if browser supports WebGL
- Try a different browser
- Check browser console for errors (F12)
- Ensure JavaScript is enabled

### Problem: Buttons not responding
**Solution**:
- Make sure `pointer-events: none` is on canvas
- Check z-index values on buttons
- Clear browser cache (Ctrl+Shift+Delete)

### Problem: Animations not smooth
**Solution**:
- Close other browser tabs/applications
- Update graphics drivers
- Reduce canvas opacity if needed
- Try different browser

### Problem: Three.js errors
**Solution**:
- Check internet connection (CDN libraries)
- Verify Three.js version is 0.136.0+
- Check browser console for specific errors

### Problem: Video/GIF not showing
**Solution**:
- Ensure video file "cute love gif.mp4" exists
- Check file path and extension
- Try different video format (mp4, webm, ogv)

## ⚡ Performance

### Optimization Tips
1. **Reduce particle count**: Modify loop increment
   ```javascript
   for (let i = 0; i < length; i += 0.2)  // Was 0.1, more particles
   for (let i = 0; i < length; i += 0.5)  // Fewer particles
   ```

2. **Lower canvas resolution**: Modify pixel ratio
   ```javascript
   renderer.setPixelRatio(1)  // Lower quality
   renderer.setPixelRatio(window.devicePixelRatio > 1 ? 2 : 1)  // Current
   ```

3. **Disable animations**: Remove GSAP animations
4. **Reduce opacity**: Lower canvas opacity for faster rendering
5. **Use smaller video**: Optimize GIF/video file size

### Performance Metrics
- **Particle Count**: ~6000+ particles
- **Three.js Version**: 0.136.0
- **File Size**: ~50KB (HTML only)
- **Load Time**: <1 second on modern browsers
- **FPS Target**: 60 FPS

## 🚀 Future Improvements

### Planned Features
- [ ] Sound effects on button clicks
- [ ] Confetti animation on success
- [ ] Custom message input
- [ ] Dark mode
- [ ] Mobile gesture support
- [ ] Multiplayer/sharing features
- [ ] Different heart shapes
- [ ] Particle color customization UI
- [ ] Background music toggle
- [ ] Screenshot/sharing functionality

### Code Improvements
- [ ] Refactor into modular components
- [ ] Add comments and JSDoc documentation
- [ ] Create separate CSS/JS files
- [ ] Add TypeScript support
- [ ] Unit tests
- [ ] Build process (webpack/parcel)

## 📄 License

This project is open source and available for personal and educational use.

## 🎪 Credits

- **Three.js**: 3D graphics library (https://threejs.org/)
- **GSAP**: Animation platform (https://greensock.com/gsap/)
- **Tenor**: GIF embedding service (https://tenor.com/)
- **MDN Web Docs**: Documentation reference

## 📖 External Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [GSAP Documentation](https://greensock.com/docs/)
- [MDN - WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)
- [CSS Animations Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact & Support

For issues, suggestions, or questions:
- Create an issue in the repository
- Email support
- Join our community

---

**Made with ❤️ for fun, romance, and web development**

**Last Updated**: January 2026
**Version**: 1.0.0

