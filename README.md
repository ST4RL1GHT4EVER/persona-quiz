# Interactive Quiz & Game Collection

A collection of interactive web applications including a personality quiz, boredom buster activity finder, and physics-based ball drop game.

## 🎯 Applications Included

### 1. Persona Quiz (`index.html`)
An interactive personality quiz that asks users 20 thoughtful questions about their preferences and generates a personalized persona description based on their answers.

**Features:**
- Name collection with validation
- 20 personality-based questions
- Back/undo functionality to review and change answers
- Real-time progress tracking
- 8 predefined personas + dynamic fallback
- Results storage for data collection
- Admin dashboard to view all quiz results

### 2. Boredom Buster (`boredom.html`)
An activity recommendation system that suggests personalized activities based on age and interests.

**Features:**
- Age-based recommendations (5-8, 9-12, 13-17, 18+)
- 8 interest categories (Art, Sports, Games, Reading, Music, Cooking, Outdoor, Tech)
- Over 130 activity suggestions
- YouTube tutorial links for each activity
- Beautiful plaid/tartan design theme

### 3. Ball Drop Physics Game (`ball-game.html`)
An interactive physics game where users plot points on a coordinate graph to create a curved path for balls to reach a bucket.

**Features:**
- Interactive coordinate graph with labeled axes
- Point plotting system
- Smooth curve generation using Catmull-Rom splines
- Realistic physics simulation (gravity, friction, collision)
- Score tracking (0-3 points)

### 4. Admin Dashboard (`admin.html`)
View and export quiz results from all users.

**Features:**
- View all quiz submissions
- Statistics and persona distribution
- Export data as JSON
- User-friendly interface

## 📁 Project Structure

```
updates/
├── index.html              # Persona Quiz (main entry point)
├── admin.html              # Admin dashboard
├── boredom.html            # Boredom Buster app
├── ball-game.html          # Ball Drop Physics Game
├── README.md               # This file
├── LICENSE                 # License information
├── CONTRIBUTING.md         # Contribution guidelines
├── docs/                   # Additional documentation
│   ├── SETUP.md           # Detailed setup instructions
│   └── DEPLOYMENT.md      # Deployment guide
├── src/                    # Source code
│   ├── css/               # Stylesheets
│   │   ├── styles.css     # Persona Quiz styles
│   │   ├── boredom.css    # Boredom Buster styles
│   │   └── ball-game.css  # Ball Game styles
│   ├── js/                # JavaScript files
│   │   ├── script.js      # Persona Quiz logic
│   │   ├── boredom.js     # Boredom Buster logic
│   │   └── ball-game.js   # Ball Game logic & physics
│   └── pages/             # HTML page templates
│       ├── index.html
│       ├── admin.html
│       ├── boredom.html
│       └── ball-game.html
└── assets/                 # Static assets (images, etc.)
```

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (Python 3, Node.js, or any HTTP server)

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/persona-quiz.git
   cd persona-quiz
   ```

2. **Navigate to the updates folder**
   ```bash
   cd updates
   ```

3. **Start a local web server**

   **Using Python 3:**
   ```bash
   python3 -m http.server 8000
   ```

   **Using Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```

   **Using Node.js (with http-server):**
   ```bash
   npx http-server -p 8000
   ```

4. **Open in your browser**
   - Persona Quiz: `http://localhost:8000/index.html`
   - Boredom Buster: `http://localhost:8000/boredom.html`
   - Ball Game: `http://localhost:8000/ball-game.html`
   - Admin Dashboard: `http://localhost:8000/admin.html`

## 📖 Usage

### Persona Quiz
1. Open `index.html` in your browser
2. Enter your name when prompted
3. Answer 20 questions about your preferences
4. Use the "Back" button to review/change answers
5. View your personalized persona result
6. Access admin dashboard to see all results

### Boredom Buster
1. Open `boredom.html` in your browser
2. Select your age range
3. Choose your interest category
4. Get personalized activity suggestions with tutorial links

### Ball Drop Game
1. Open `ball-game.html` in your browser
2. Click on the graph to plot points
3. Create a path from the tunnel to the bucket
4. Click "Submit Path" to drop the balls
5. Score points for balls that land in the bucket

## 🌐 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings → Pages
3. Select "main" branch as source
4. Your site will be live at `https://YOUR-USERNAME.github.io/persona-quiz/`

### Netlify
1. Create an account at [Netlify](https://netlify.com)
2. Drag and drop the `updates` folder
3. Your site will be live instantly

### Vercel
1. Create an account at [Vercel](https://vercel.com)
2. Import your repository
3. Deploy automatically

See `docs/DEPLOYMENT.md` for detailed deployment instructions.

## 🛠️ Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Game logic and interactivity
- **Canvas API** - Graphics rendering (Ball Game)
- **LocalStorage API** - Data persistence

## 📝 Features in Detail

### Persona Quiz
- Dynamic persona generation based on answer patterns
- Trait-based matching algorithm
- Data collection and storage
- Responsive design for all devices

### Boredom Buster
- Comprehensive activity database (130+ activities)
- Age-appropriate recommendations
- YouTube integration for tutorials
- Beautiful plaid/tartan UI theme

### Ball Game
- Real-time physics simulation
- Smooth curve interpolation
- Collision detection
- Score tracking system

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Created for educational purposes and personal use.

## 🙏 Acknowledgments

- Design inspiration from modern web UI/UX patterns
- Physics algorithms based on standard game development practices

## 📧 Support

For questions or issues, please open an issue on the GitHub repository.

---

**Enjoy exploring your personality, finding activities, and playing the physics game!** 🎉

