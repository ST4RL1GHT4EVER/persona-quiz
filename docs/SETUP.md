# Setup Guide

Detailed setup instructions for running the Interactive Quiz & Game Collection locally.

## Requirements

- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Local web server (Python 3, Node.js, or any HTTP server)
- No additional dependencies required

## Step-by-Step Setup

### Method 1: Python HTTP Server (Recommended)

1. **Check Python installation**
   ```bash
   python3 --version
   ```
   Should show Python 3.x.x

2. **Navigate to project directory**
   ```bash
   cd /path/to/updates
   ```

3. **Start the server**
   ```bash
   python3 -m http.server 8000
   ```

4. **Access the applications**
   - Open your browser
   - Go to `http://localhost:8000/index.html`

### Method 2: Node.js http-server

1. **Install http-server globally**
   ```bash
   npm install -g http-server
   ```

2. **Navigate to project directory**
   ```bash
   cd /path/to/updates
   ```

3. **Start the server**
   ```bash
   http-server -p 8000
   ```

4. **Access the applications**
   - Go to `http://localhost:8000/index.html`

### Method 3: PHP Built-in Server

1. **Check PHP installation**
   ```bash
   php --version
   ```

2. **Navigate to project directory**
   ```bash
   cd /path/to/updates
   ```

3. **Start the server**
   ```bash
   php -S localhost:8000
   ```

4. **Access the applications**
   - Go to `http://localhost:8000/index.html`

### Method 4: VS Code Live Server

1. **Install Live Server extension** in VS Code
2. **Right-click on index.html**
3. **Select "Open with Live Server"**

## Troubleshooting

### Port Already in Use
If port 8000 is busy, use a different port:
```bash
python3 -m http.server 8080
```
Then access via `http://localhost:8080`

### CORS Issues
Always use a web server. Opening HTML files directly (file://) may cause issues with localStorage and certain APIs.

### Files Not Loading
- Check that all file paths are correct
- Ensure you're accessing via HTTP (not file://)
- Check browser console for errors

## Verification

After setup, you should be able to:
- ✅ Access all four applications
- ✅ See styling correctly applied
- ✅ Interact with all features
- ✅ See no console errors

## Next Steps

- Read the main [README.md](../README.md) for usage instructions
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment options

