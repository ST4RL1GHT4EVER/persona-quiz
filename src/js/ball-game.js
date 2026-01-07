// Game Configuration
const CONFIG = {
    canvasWidth: 800,
    canvasHeight: 600,
    gridSize: 50,
    tunnelWidth: 60,
    tunnelHeight: 40,
    bucketWidth: 80,
    bucketHeight: 60,
    ballRadius: 10,
    gravity: 0.5,
    friction: 0.98,
    bounceDamping: 0.6
};

// Game State
let gameState = {
    plotting: true,
    running: false,
    finished: false,
    points: [],
    curvePath: [],
    balls: [],
    tunnelX: 0,
    bucketX: 0,
    score: 0
};

// Canvas and Context
let canvas, ctx;

// DOM Elements
let submitBtn, clearBtn, restartBtn, pointsDisplay, scoreDisplay, gameMessage;

// Initialize Game
function init() {
    // Get canvas and context
    canvas = document.getElementById('game-canvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = CONFIG.canvasWidth;
    canvas.height = CONFIG.canvasHeight;
    
    // Get DOM elements
    submitBtn = document.getElementById('submit-btn');
    clearBtn = document.getElementById('clear-btn');
    restartBtn = document.getElementById('restart-btn');
    pointsDisplay = document.getElementById('points-display');
    scoreDisplay = document.getElementById('score');
    gameMessage = document.getElementById('game-message');
    
    // Event listeners
    canvas.addEventListener('click', handleCanvasClick);
    submitBtn.addEventListener('click', handleSubmit);
    clearBtn.addEventListener('click', handleClear);
    restartBtn.addEventListener('click', handleRestart);
    
    // Initialize game positions
    setupGame();
    
    // Start render loop
    render();
}

// Setup Game - Randomize positions
function setupGame() {
    // Random tunnel position (top half)
    gameState.tunnelX = Math.random() * (CONFIG.canvasWidth - CONFIG.tunnelWidth - 100) + 50;
    
    // Random bucket position (bottom)
    gameState.bucketX = Math.random() * (CONFIG.canvasWidth - CONFIG.bucketWidth - 100) + 50;
    
    gameState.points = [];
    gameState.curvePath = [];
    gameState.balls = [];
    gameState.score = 0;
    gameState.plotting = true;
    gameState.running = false;
    gameState.finished = false;
    
    updatePointsDisplay();
    updateScore();
}

// Handle Canvas Click - Plot Points
function handleCanvasClick(e) {
    if (!gameState.plotting) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    gameState.points.push({ x, y });
    updatePointsDisplay();
}

// Handle Submit - Create Curve and Drop Balls
function handleSubmit() {
    if (gameState.points.length < 2) {
        gameMessage.textContent = 'Please plot at least 2 points!';
        return;
    }
    
    gameState.plotting = false;
    gameState.running = true;
    submitBtn.disabled = true;
    clearBtn.disabled = true;
    gameMessage.textContent = 'Balls dropping...';
    
    // Generate curve from points
    generateCurve();
    
    // Create balls
    createBalls();
}

// Handle Clear - Reset Points
function handleClear() {
    gameState.points = [];
    updatePointsDisplay();
    gameMessage.textContent = '';
}

// Handle Restart - Reset Game
function handleRestart() {
    submitBtn.disabled = false;
    clearBtn.disabled = false;
    restartBtn.style.display = 'none';
    gameMessage.textContent = '';
    setupGame();
}

// Update Points Display
function updatePointsDisplay() {
    if (gameState.points.length === 0) {
        pointsDisplay.innerHTML = '<p style="color: #6c757d;">No points plotted yet</p>';
        return;
    }
    
    pointsDisplay.innerHTML = gameState.points.map((p, i) => `
        <div class="point-item">Point ${i + 1}: (${Math.round(p.x)}, ${Math.round(p.y)})</div>
    `).join('');
}

// Update Score
function updateScore() {
    scoreDisplay.textContent = gameState.score;
}

// Generate Smooth Curve from Points
function generateCurve() {
    gameState.curvePath = [];
    
    if (gameState.points.length < 2) return;
    
    // Use Catmull-Rom spline for smooth curve
    const points = gameState.points;
    const segments = 50; // Points per segment
    
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[Math.max(0, i - 1)];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[Math.min(points.length - 1, i + 2)];
        
        for (let t = 0; t < segments; t++) {
            const u = t / segments;
            const point = catmullRom(p0, p1, p2, p3, u);
            gameState.curvePath.push(point);
        }
    }
    
    // Add last point
    gameState.curvePath.push(points[points.length - 1]);
}

// Catmull-Rom Spline Interpolation
function catmullRom(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    
    const x = 0.5 * (
        (2 * p1.x) +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
    );
    
    const y = 0.5 * (
        (2 * p1.y) +
        (-p0.y + p2.y) * t +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3
    );
    
    return { x, y };
}

// Create Balls
function createBalls() {
    const tunnelCenterX = gameState.tunnelX + CONFIG.tunnelWidth / 2;
    const tunnelBottom = CONFIG.tunnelHeight;
    
    // Create 3 balls with slight offsets
    for (let i = 0; i < 3; i++) {
        gameState.balls.push({
            x: tunnelCenterX + (i - 1) * 15,
            y: tunnelBottom,
            vx: 0,
            vy: 0,
            radius: CONFIG.ballRadius,
            rotation: 0,
            onCurve: false,
            inBucket: false,
            pathIndex: 0
        });
    }
}

// Physics Update
function updatePhysics() {
    if (!gameState.running) return;
    
    let allBallsStopped = true;
    
    gameState.balls.forEach(ball => {
        if (ball.inBucket) return;
        
        // Apply gravity
        ball.vy += CONFIG.gravity;
        
        // Update position
        ball.x += ball.vx;
        ball.y += ball.vy;
        
        // Check collision with curve
        if (gameState.curvePath.length > 0) {
            checkCurveCollision(ball);
        }
        
        // Check if ball is in bucket
        checkBucketCollision(ball);
        
        // Apply friction
        ball.vx *= CONFIG.friction;
        ball.vy *= CONFIG.friction;
        
        // Update rotation
        ball.rotation += ball.vx * 0.1;
        
        // Check if ball is still moving
        if (Math.abs(ball.vx) > 0.1 || Math.abs(ball.vy) > 0.1 || ball.y < CONFIG.canvasHeight) {
            allBallsStopped = false;
        }
    });
    
    // End game when all balls stopped
    if (allBallsStopped && !gameState.finished) {
        endGame();
    }
}

// Check Collision with Curve
function checkCurveCollision(ball) {
    for (let i = 0; i < gameState.curvePath.length - 1; i++) {
        const p1 = gameState.curvePath[i];
        const p2 = gameState.curvePath[i + 1];
        
        // Check distance to line segment
        const dist = distanceToSegment(ball.x, ball.y, p1.x, p1.y, p2.x, p2.y);
        
        if (dist < ball.radius + 2) {
            // Ball is on the curve
            ball.onCurve = true;
            
            // Calculate curve normal
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            
            if (length > 0) {
                // Tangent direction
                const tx = dx / length;
                const ty = dy / length;
                
                // Normal direction (perpendicular)
                const nx = -ty;
                const ny = tx;
                
                // Project ball onto curve
                const closest = closestPointOnSegment(ball.x, ball.y, p1.x, p1.y, p2.x, p2.y);
                ball.x = closest.x + nx * ball.radius;
                ball.y = closest.y + ny * ball.radius;
                
                // Adjust velocity to follow curve
                const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
                ball.vx = tx * speed * 0.8;
                ball.vy = ty * speed * 0.8 + CONFIG.gravity;
            }
            break;
        }
    }
}

// Distance from point to line segment
function distanceToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lengthSquared = dx * dx + dy * dy;
    
    if (lengthSquared === 0) {
        return Math.sqrt((px - x1) * (px - x1) + (py - y1) * (py - y1));
    }
    
    let t = ((px - x1) * dx + (py - y1) * dy) / lengthSquared;
    t = Math.max(0, Math.min(1, t));
    
    const closestX = x1 + t * dx;
    const closestY = y1 + t * dy;
    
    return Math.sqrt((px - closestX) * (px - closestX) + (py - closestY) * (py - closestY));
}

// Closest point on line segment
function closestPointOnSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lengthSquared = dx * dx + dy * dy;
    
    if (lengthSquared === 0) {
        return { x: x1, y: y1 };
    }
    
    let t = ((px - x1) * dx + (py - y1) * dy) / lengthSquared;
    t = Math.max(0, Math.min(1, t));
    
    return {
        x: x1 + t * dx,
        y: y1 + t * dy
    };
}

// Check if ball is in bucket
function checkBucketCollision(ball) {
    const bucketY = CONFIG.canvasHeight - CONFIG.bucketHeight;
    const bucketLeft = gameState.bucketX;
    const bucketRight = gameState.bucketX + CONFIG.bucketWidth;
    
    if (!ball.inBucket &&
        ball.y + ball.radius >= bucketY &&
        ball.x >= bucketLeft &&
        ball.x <= bucketRight) {
        
        ball.inBucket = true;
        ball.vy = 0;
        ball.vx = 0;
        gameState.score++;
        updateScore();
    }
}

// End Game
function endGame() {
    gameState.finished = true;
    gameState.running = false;
    restartBtn.style.display = 'block';
    
    if (gameState.score === 3) {
        gameMessage.textContent = 'Perfect! All balls in the bucket! 🎉';
    } else if (gameState.score > 0) {
        gameMessage.textContent = `Good job! ${gameState.score} ball(s) made it!`;
    } else {
        gameMessage.textContent = 'Try again! No balls made it to the bucket.';
    }
}

// Render Loop
function render() {
    // Clear canvas
    ctx.clearRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);
    
    // Draw graph background
    drawGraph();
    
    // Draw tunnel
    drawTunnel();
    
    // Draw bucket
    drawBucket();
    
    // Draw plotted points
    if (gameState.plotting) {
        drawPlottedPoints();
    }
    
    // Draw curve
    if (gameState.curvePath.length > 0) {
        drawCurve();
    }
    
    // Draw balls
    drawBalls();
    
    // Update physics
    updatePhysics();
    
    // Continue loop
    requestAnimationFrame(render);
}

// Draw Graph with Axes
function drawGraph() {
    // Draw grid
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;
    
    // Vertical lines
    for (let x = 0; x <= CONFIG.canvasWidth; x += CONFIG.gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CONFIG.canvasHeight);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= CONFIG.canvasHeight; y += CONFIG.gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CONFIG.canvasWidth, y);
        ctx.stroke();
    }
    
    // Draw axes
    ctx.strokeStyle = '#495057';
    ctx.lineWidth = 2;
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(30, 0);
    ctx.lineTo(30, CONFIG.canvasHeight - 30);
    ctx.stroke();
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(30, CONFIG.canvasHeight - 30);
    ctx.lineTo(CONFIG.canvasWidth, CONFIG.canvasHeight - 30);
    ctx.stroke();
    
    // Axis labels
    ctx.fillStyle = '#495057';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('Y', 10, 20);
    ctx.fillText('X', CONFIG.canvasWidth - 20, CONFIG.canvasHeight - 10);
    
    // Draw axis numbers
    ctx.font = '10px Arial';
    for (let i = 1; i <= Math.floor(CONFIG.canvasWidth / CONFIG.gridSize); i++) {
        ctx.fillText(i * 50, 30 + i * CONFIG.gridSize - 10, CONFIG.canvasHeight - 10);
    }
    
    for (let i = 1; i <= Math.floor(CONFIG.canvasHeight / CONFIG.gridSize); i++) {
        ctx.fillText(i * 50, 5, CONFIG.canvasHeight - 30 - i * CONFIG.gridSize + 5);
    }
}

// Draw Tunnel
function drawTunnel() {
    const x = gameState.tunnelX;
    const y = 0;
    
    ctx.fillStyle = '#6c757d';
    ctx.fillRect(x, y, CONFIG.tunnelWidth, CONFIG.tunnelHeight);
    
    ctx.strokeStyle = '#495057';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, CONFIG.tunnelWidth, CONFIG.tunnelHeight);
    
    // Label
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('TUNNEL', x + CONFIG.tunnelWidth / 2, y + CONFIG.tunnelHeight / 2 + 5);
    ctx.textAlign = 'left';
}

// Draw Bucket
function drawBucket() {
    const x = gameState.bucketX;
    const y = CONFIG.canvasHeight - CONFIG.bucketHeight;
    
    // Bucket body
    ctx.fillStyle = '#ffc107';
    ctx.beginPath();
    ctx.moveTo(x + 10, y);
    ctx.lineTo(x, y + CONFIG.bucketHeight);
    ctx.lineTo(x + CONFIG.bucketWidth, y + CONFIG.bucketHeight);
    ctx.lineTo(x + CONFIG.bucketWidth - 10, y);
    ctx.closePath();
    ctx.fill();
    
    ctx.strokeStyle = '#ff9800';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Label
    ctx.fillStyle = '#495057';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('BUCKET', x + CONFIG.bucketWidth / 2, y + CONFIG.bucketHeight / 2);
    ctx.textAlign = 'left';
}

// Draw Plotted Points
function drawPlottedPoints() {
    gameState.points.forEach((point, index) => {
        // Draw point
        ctx.fillStyle = '#dc3545';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw number label
        ctx.fillStyle = '#495057';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(index + 1, point.x + 10, point.y - 10);
        
        // Draw connecting lines
        if (index > 0) {
            const prevPoint = gameState.points[index - 1];
            ctx.strokeStyle = '#dc3545';
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(prevPoint.x, prevPoint.y);
            ctx.lineTo(point.x, point.y);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    });
}

// Draw Curve
function drawCurve() {
    if (gameState.curvePath.length < 2) return;
    
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    ctx.moveTo(gameState.curvePath[0].x, gameState.curvePath[0].y);
    
    for (let i = 1; i < gameState.curvePath.length; i++) {
        ctx.lineTo(gameState.curvePath[i].x, gameState.curvePath[i].y);
    }
    
    ctx.stroke();
}

// Draw Balls
function drawBalls() {
    gameState.balls.forEach(ball => {
        ctx.save();
        ctx.translate(ball.x, ball.y);
        ctx.rotate(ball.rotation);
        
        // Ball body
        ctx.fillStyle = ball.inBucket ? '#28a745' : '#ff6b6b';
        ctx.beginPath();
        ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Ball outline
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Ball stripe (for rotation effect)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-ball.radius, 0);
        ctx.lineTo(ball.radius, 0);
        ctx.stroke();
        
        ctx.restore();
    });
}

// Initialize game when page loads
window.addEventListener('load', init);

