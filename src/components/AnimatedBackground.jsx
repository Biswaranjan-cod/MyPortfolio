import React from 'react';

const AnimatedBackground = () => {
  // Generate random positions for floating elements
  const floatingElements = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 4,
    duration: 8 + Math.random() * 6,
    size: 20 + Math.random() * 40
  }));

  const codeSnippets = [
    'const app = () => {',
    'function getData() {',
    'import React from',
    'export default',
    'useState(false)',
    'useEffect(() => {',
    'return response',
    'async/await',
    'map((item) => {',
    'filter(x => x)',
    'console.log()',
    'npm install',
    'git commit -m',
    'localhost:3000',
    'API_KEY=secret',
    'MongoDB.connect'
  ];

  const syntaxElements = [
    { text: '{', color: 'text-yellow-400' },
    { text: '}', color: 'text-yellow-400' },
    { text: '()', color: 'text-blue-400' },
    { text: '=>', color: 'text-purple-400' },
    { text: '[]', color: 'text-green-400' },
    { text: '&&', color: 'text-red-400' },
    { text: '||', color: 'text-orange-400' },
    { text: '===', color: 'text-cyan-400' },
    { text: '!==', color: 'text-pink-400' },
    { text: '...', color: 'text-indigo-400' }
  ];

  const terminalCommands = [
    '$ npm start',
    '$ git push origin',
    '$ yarn build',
    '$ node server.js',
    '$ npm run dev',
    '$ git status',
    '$ code .',
    '$ npm test'
  ];

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20 overflow-hidden">
      {/* Binary Matrix Rain */}
      <div className="absolute inset-0 overflow-hidden opacity-15">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`binary-${i}`}
            className="absolute text-green-400 font-mono text-sm leading-tight"
            style={{
              left: `${i * 8.33}%`,
              animation: `binaryRain ${10 + i}s linear infinite`,
              animationDelay: `${i * 0.8}s`
            }}
          >
            {Array.from({ length: 30 }).map((_, j) => (
              <div key={j} className="mb-1">
                {Math.random() > 0.5 ? '1' : '0'}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Floating Code Snippets */}
      <div className="absolute inset-0">
        {codeSnippets.map((snippet, index) => (
          <div
            key={`code-${index}`}
            className="absolute font-mono text-xs sm:text-sm opacity-30 text-blue-300 bg-gray-900/40 px-2 py-1 rounded border border-blue-500/20"
            style={{
              left: `${5 + (index * 6)}%`,
              top: `${10 + (index * 5.5)}%`,
              animation: `codeFloat ${12 + index}s ease-in-out infinite`,
              animationDelay: `${index * 1.2}s`
            }}
          >
            {snippet}
          </div>
        ))}
      </div>

      {/* Animated Syntax Elements */}
      <div className="absolute inset-0">
        {syntaxElements.map((element, index) => (
          <div
            key={`syntax-${index}`}
            className={`absolute font-mono text-lg sm:text-xl lg:text-2xl font-bold opacity-40 ${element.color}`}
            style={{
              left: `${10 + (index * 8)}%`,
              top: `${15 + (index * 7)}%`,
              animation: `syntaxPulse ${6 + index}s ease-in-out infinite`,
              animationDelay: `${index * 0.7}s`
            }}
          >
            {element.text}
          </div>
        ))}
      </div>

      {/* Terminal Commands */}
      <div className="absolute inset-0">
        {terminalCommands.map((command, index) => (
          <div
            key={`terminal-${index}`}
            className="absolute font-mono text-xs opacity-25 text-green-300 bg-black/30 px-3 py-1 rounded border-l-2 border-green-400"
            style={{
              right: `${5 + (index * 7)}%`,
              top: `${20 + (index * 8)}%`,
              animation: `terminalType ${8 + index}s ease-in-out infinite`,
              animationDelay: `${index * 1.5}s`
            }}
          >
            {command}
          </div>
        ))}
      </div>

      {/* Animated Code Blocks */}
      <div className="absolute inset-0">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`codeblock-${i}`}
            className="absolute opacity-20"
            style={{
              left: `${15 + (i * 15)}%`,
              top: `${25 + (i * 12)}%`,
              animation: `codeBlockSlide ${15 + i * 2}s linear infinite`,
              animationDelay: `${i * 2}s`
            }}
          >
            <div className="bg-gray-900/60 border border-blue-500/30 rounded-lg p-3 font-mono text-xs">
              <div className="flex space-x-1 mb-2">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              </div>
              <div className="text-blue-300">{'function hello() {'}</div>
              <div className="text-green-300 ml-4">return "world";</div>
              <div className="text-blue-300">}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0">
        {floatingElements.map((element) => (
          <div
            key={element.id}
            className="absolute opacity-20"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animation: `geometricFloat ${element.duration}s ease-in-out infinite`,
              animationDelay: `${element.delay}s`
            }}
          >
            {element.id % 3 === 0 ? (
              <div 
                className="bg-gradient-to-r from-cyan-400/40 to-blue-500/40 rounded-full"
                style={{
                  width: `${element.size}px`,
                  height: `${element.size}px`,
                }}
              ></div>
            ) : element.id % 3 === 1 ? (
              <div 
                className="bg-gradient-to-r from-purple-400/40 to-pink-500/40"
                style={{
                  width: `${element.size}px`,
                  height: `${element.size}px`,
                  clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                }}
              ></div>
            ) : (
              <div 
                className="bg-gradient-to-r from-green-400/40 to-emerald-500/40"
                style={{
                  width: `${element.size}px`,
                  height: `${element.size}px`,
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                }}
              ></div>
            )}
          </div>
        ))}
      </div>

      {/* Animated Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`line-${i}`}
            x1={`${i * 12.5}%`}
            y1="0%"
            x2={`${(i + 1) * 12.5}%`}
            y2="100%"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            style={{
              animation: `lineFlow ${20 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1}s`,
            }}
          />
        ))}
      </svg>

      {/* Particle System */}
      <div className="absolute inset-0">
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-blue-400/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particleMove ${15 + i}s linear infinite`,
              animationDelay: `${i * 0.3}s`
            }}
          ></div>
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/4 left-1/4 w-60 h-60 lg:w-80 lg:h-80 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 rounded-full blur-3xl"
          style={{
            animation: 'orbFloat 25s ease-in-out infinite'
          }}
        ></div>
        <div 
          className="absolute top-3/4 right-1/4 w-48 h-48 lg:w-64 lg:h-64 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl"
          style={{
            animation: 'orbFloat 30s ease-in-out infinite reverse',
            animationDelay: '5s'
          }}
        ></div>
      </div>

    </div>
  );
};

export default AnimatedBackground;