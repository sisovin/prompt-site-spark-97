export const generateWebsiteHTML = (prompt: string): string => {
  const colors = [
    ["#8B5CF6", "#3B82F6"],
    ["#EC4899", "#8B5CF6"],
    ["#3B82F6", "#06B6D4"],
    ["#10B981", "#3B82F6"],
  ];
  
  const [color1, color2] = colors[Math.floor(Math.random() * colors.length)];
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${prompt.slice(0, 50)}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: system-ui, -apple-system, sans-serif;
            background: linear-gradient(135deg, ${color1} 0%, ${color2} 100%);
            min-height: 100vh;
            color: white;
            padding: 2rem;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        header {
            text-align: center;
            margin-bottom: 3rem;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border-radius: 1rem;
        }
        
        h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
            font-weight: bold;
        }
        
        .subtitle {
            font-size: 1.25rem;
            opacity: 0.9;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .card {
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(10px);
            padding: 2rem;
            border-radius: 1rem;
            transition: transform 0.3s;
        }
        
        .card:hover {
            transform: translateY(-5px);
        }
        
        .card h2 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }
        
        .card p {
            line-height: 1.6;
            opacity: 0.9;
        }
        
        .cta {
            display: inline-block;
            padding: 1rem 2rem;
            background: white;
            color: ${color1};
            text-decoration: none;
            border-radius: 0.5rem;
            font-weight: bold;
            transition: transform 0.3s;
        }
        
        .cta:hover {
            transform: scale(1.05);
        }
        
        footer {
            text-align: center;
            padding: 2rem;
            opacity: 0.8;
        }
        
        @media (max-width: 768px) {
            h1 {
                font-size: 2rem;
            }
            
            .grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Welcome to Your New Website</h1>
            <p class="subtitle">${prompt}</p>
        </header>
        
        <div class="grid">
            <div class="card">
                <h2>Feature One</h2>
                <p>Experience cutting-edge design and functionality tailored to your needs. Our platform delivers excellence in every detail.</p>
            </div>
            
            <div class="card">
                <h2>Feature Two</h2>
                <p>Responsive and modern interface that works seamlessly across all devices. Beautiful on desktop, tablet, and mobile.</p>
            </div>
            
            <div class="card">
                <h2>Feature Three</h2>
                <p>Built with performance in mind. Fast loading times and smooth interactions ensure the best user experience.</p>
            </div>
        </div>
        
        <div style="text-align: center; margin: 3rem 0;">
            <a href="#" class="cta">Get Started</a>
        </div>
        
        <footer>
            <p>Generated with AI • ${new Date().getFullYear()}</p>
        </footer>
    </div>
</body>
</html>`;
};
