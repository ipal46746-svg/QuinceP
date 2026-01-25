import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Download, Monitor } from 'lucide-react';

// Video dimensions (vertical 1080x1920)
const VIDEO_WIDTH = 1080;
const VIDEO_HEIGHT = 1920;
const TOTAL_DURATION = 35; // seconds

// Scene timing
const SCENES = {
  scene1: { start: 0, end: 3 },
  scene2: { start: 3, end: 12 },
  scene3: { start: 12, end: 25 },
  scene4: { start: 25, end: 35 },
};

// Radar chart data
const PILLARS = [
  { name: '记忆', angle: -90 },
  { name: '生成', angle: -18 },
  { name: 'Agent', angle: 54 },
  { name: '多模态', angle: 126 },
  { name: '自适应', angle: 198 },
];

// Market data
const MARKET_DATA = [
  { year: 2020, value: 5 },
  { year: 2021, value: 8 },
  { year: 2022, value: 15 },
  { year: 2023, value: 35 },
  { year: 2024, value: 80 },
  { year: 2025, value: 150 },
  { year: 2026, value: 280 },
];

const AINativeVideo: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Animation loop
  const animate = useCallback((timestamp: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp;
    }

    const elapsed = (timestamp - startTimeRef.current) / 1000;
    const newTime = Math.min(elapsed, TOTAL_DURATION);

    setCurrentTime(newTime);

    if (newTime < TOTAL_DURATION) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      setIsPlaying(false);
    }
  }, []);

  const play = useCallback(() => {
    if (currentTime >= TOTAL_DURATION) {
      setCurrentTime(0);
      startTimeRef.current = null;
    }
    setIsPlaying(true);
    animationRef.current = requestAnimationFrame(animate);
  }, [currentTime, animate]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    startTimeRef.current = null;
  }, []);

  const reset = useCallback(() => {
    pause();
    setCurrentTime(0);
    startTimeRef.current = null;
  }, [pause]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Determine current scene
  const getCurrentScene = () => {
    if (currentTime < SCENES.scene1.end) return 1;
    if (currentTime < SCENES.scene2.end) return 2;
    if (currentTime < SCENES.scene3.end) return 3;
    return 4;
  };

  const currentScene = getCurrentScene();

  // Scene-specific progress calculations
  const getSceneProgress = (sceneNum: number) => {
    const scene = SCENES[`scene${sceneNum}` as keyof typeof SCENES];
    if (currentTime < scene.start) return 0;
    if (currentTime > scene.end) return 1;
    return (currentTime - scene.start) / (scene.end - scene.start);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      {/* Controls */}
      <div className="mb-4 flex items-center gap-4 bg-gray-800 px-6 py-3 rounded-full">
        <button
          onClick={isPlaying ? pause : play}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white hover:scale-105 transition-transform"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
        </button>
        <button
          onClick={reset}
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-gray-600 transition-colors"
        >
          <RotateCcw size={18} />
        </button>
        <div className="text-white font-mono text-sm w-32">
          {currentTime.toFixed(1)}s / {TOTAL_DURATION}s
        </div>
        <div className="text-gray-400 text-sm">
          场景 {currentScene}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-md mb-6 bg-gray-800 rounded-full h-2 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 transition-all duration-100"
          style={{ width: `${(currentTime / TOTAL_DURATION) * 100}%` }}
        />
      </div>

      {/* Video Preview Container */}
      <div
        ref={containerRef}
        className="relative bg-black overflow-hidden rounded-2xl shadow-2xl"
        style={{
          width: '360px',
          height: '640px',
          aspectRatio: '9/16'
        }}
      >
        {/* Scaled SVG Canvas */}
        <svg
          viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
          className="w-full h-full"
          style={{ background: 'linear-gradient(180deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)' }}
        >
          <defs>
            {/* Gradient definitions */}
            <linearGradient id="titleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="50%" stopColor="#feca57" />
              <stop offset="100%" stopColor="#ff9ff3" />
            </linearGradient>

            <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>

            <linearGradient id="curveGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d9ff" />
              <stop offset="50%" stopColor="#9c27b0" />
              <stop offset="100%" stopColor="#ff4081" />
            </linearGradient>

            <linearGradient id="legacyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4a5568" />
              <stop offset="100%" stopColor="#2d3748" />
            </linearGradient>

            <linearGradient id="nativeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <filter id="strongGlow">
              <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Scene 1: Title Animation (0-3s) */}
          {currentScene === 1 && (
            <Scene1 progress={getSceneProgress(1)} />
          )}

          {/* Scene 2: Legacy vs Native (3-12s) */}
          {currentScene === 2 && (
            <Scene2 progress={getSceneProgress(2)} />
          )}

          {/* Scene 3: Radar Chart (12-25s) */}
          {currentScene === 3 && (
            <Scene3 progress={getSceneProgress(3)} />
          )}

          {/* Scene 4: Growth Curve & CTA (25-35s) */}
          {currentScene === 4 && (
            <Scene4 progress={getSceneProgress(4)} />
          )}
        </svg>
      </div>

      {/* Info */}
      <div className="mt-6 text-gray-400 text-sm text-center">
        <p>分辨率: 1080 x 1920 (竖屏)</p>
        <p className="mt-1">提示: 可使用浏览器录屏工具录制此动画</p>
      </div>
    </div>
  );
};

// Scene 1: Title Animation
const Scene1: React.FC<{ progress: number }> = ({ progress }) => {
  const titleOpacity = Math.min(1, progress * 3);
  const titleScale = 0.8 + Math.min(0.2, progress * 0.6);
  const subtitleOpacity = Math.max(0, (progress - 0.3) * 2);
  const subtitleY = 1100 + Math.max(0, (1 - progress * 2) * 50);

  // Shake effect for emphasis
  const shakeX = progress > 0.5 && progress < 0.7 ? Math.sin(progress * 50) * 5 : 0;

  return (
    <g>
      {/* Background particles */}
      {[...Array(20)].map((_, i) => {
        const x = 100 + (i * 47) % 880;
        const y = 200 + (i * 89) % 1500;
        const delay = i * 0.1;
        const particleProgress = Math.max(0, progress - delay);
        const opacity = Math.sin(particleProgress * Math.PI) * 0.5;
        return (
          <circle
            key={i}
            cx={x}
            cy={y - particleProgress * 100}
            r={3 + (i % 3)}
            fill="#feca57"
            opacity={opacity}
          />
        );
      })}

      {/* Main title */}
      <g transform={`translate(${540 + shakeX}, 850) scale(${titleScale})`}>
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fill="url(#titleGradient)"
          fontSize="120"
          fontWeight="bold"
          opacity={titleOpacity}
          filter="url(#strongGlow)"
        >
          别再被忽悠了！
        </text>
      </g>

      {/* Subtitle */}
      <text
        x="540"
        y={subtitleY}
        textAnchor="middle"
        fill="#ffffff"
        fontSize="48"
        opacity={subtitleOpacity}
      >
        给旧软件加个 Chatbot
      </text>
      <text
        x="540"
        y={subtitleY + 70}
        textAnchor="middle"
        fill="#ff6b6b"
        fontSize="56"
        fontWeight="bold"
        opacity={subtitleOpacity}
        filter="url(#glow)"
      >
        不叫 AI Native！
      </text>

      {/* Decorative lines */}
      <line
        x1={200 - progress * 200}
        y1="750"
        x2={400}
        y2="750"
        stroke="#feca57"
        strokeWidth="4"
        opacity={titleOpacity * 0.6}
      />
      <line
        x1={680}
        y1="750"
        x2={880 + progress * 200}
        y2="750"
        stroke="#feca57"
        strokeWidth="4"
        opacity={titleOpacity * 0.6}
      />
    </g>
  );
};

// Scene 2: Legacy vs Native Comparison
const Scene2: React.FC<{ progress: number }> = ({ progress }) => {
  const fadeIn = Math.min(1, progress * 3);
  const leftSlide = Math.min(1, progress * 2);
  const rightSlide = Math.min(1, Math.max(0, progress - 0.2) * 2);
  const arrowProgress = Math.max(0, Math.min(1, (progress - 0.5) * 3));
  const vsOpacity = Math.min(1, Math.max(0, (progress - 0.3) * 3));

  return (
    <g>
      {/* Title */}
      <text
        x="540"
        y="200"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="72"
        fontWeight="bold"
        opacity={fadeIn}
      >
        两种模式对比
      </text>

      {/* Left side - Legacy */}
      <g transform={`translate(${-300 + leftSlide * 300}, 0)`} opacity={leftSlide}>
        {/* Card */}
        <rect
          x="80"
          y="350"
          width="400"
          height="900"
          rx="30"
          fill="url(#legacyGradient)"
          stroke="#4a5568"
          strokeWidth="3"
        />

        {/* Icon - Traditional UI */}
        <rect x="180" y="420" width="200" height="150" rx="10" fill="#1a202c" stroke="#4a5568" strokeWidth="2" />
        <rect x="200" y="440" width="60" height="8" rx="4" fill="#4a5568" />
        <rect x="200" y="460" width="100" height="8" rx="4" fill="#4a5568" />
        <rect x="200" y="490" width="160" height="40" rx="5" fill="#2d3748" stroke="#4a5568" />
        <rect x="200" y="540" width="160" height="40" rx="5" fill="#2d3748" stroke="#4a5568" />

        {/* Label */}
        <text x="280" y="680" textAnchor="middle" fill="#ff6b6b" fontSize="64" fontWeight="bold">
          指令型
        </text>

        {/* Description points */}
        <text x="120" y="780" fill="#a0aec0" fontSize="36">• 固定菜单</text>
        <text x="120" y="840" fill="#a0aec0" fontSize="36">• 预设流程</text>
        <text x="120" y="900" fill="#a0aec0" fontSize="36">• 手动操作</text>
        <text x="120" y="960" fill="#a0aec0" fontSize="36">• 单一界面</text>

        {/* X mark */}
        <circle cx="280" cy="1140" r="50" fill="#e53e3e" opacity="0.2" />
        <text x="280" y="1160" textAnchor="middle" fill="#e53e3e" fontSize="72" fontWeight="bold">✗</text>
      </g>

      {/* VS */}
      <text
        x="540"
        y="850"
        textAnchor="middle"
        fill="#feca57"
        fontSize="80"
        fontWeight="bold"
        opacity={vsOpacity}
        filter="url(#glow)"
      >
        VS
      </text>

      {/* Right side - Native */}
      <g transform={`translate(${300 - rightSlide * 300}, 0)`} opacity={rightSlide}>
        {/* Card */}
        <rect
          x="600"
          y="350"
          width="400"
          height="900"
          rx="30"
          fill="url(#nativeGradient)"
          stroke="#667eea"
          strokeWidth="3"
        />

        {/* Icon - AI Generated UI */}
        <g transform="translate(700, 420)">
          <rect width="200" height="150" rx="10" fill="#1a1a3e" stroke="#667eea" strokeWidth="2" />
          {/* Dynamic elements */}
          <circle cx="40" cy="40" r="20" fill="#667eea" opacity="0.7">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
          <rect x="80" y="25" width="100" height="10" rx="5" fill="#9c27b0">
            <animate attributeName="width" values="80;100;80" dur="1.5s" repeatCount="indefinite" />
          </rect>
          <rect x="80" y="45" width="60" height="8" rx="4" fill="#764ba2" />
          <path d="M20,80 Q60,60 100,90 T180,80" stroke="#00d9ff" strokeWidth="3" fill="none" opacity="0.8">
            <animate attributeName="d" values="M20,80 Q60,60 100,90 T180,80;M20,90 Q60,80 100,70 T180,90;M20,80 Q60,60 100,90 T180,80" dur="3s" repeatCount="indefinite" />
          </path>
          <circle cx="160" cy="120" r="15" fill="#ff4081" opacity="0.6">
            <animate attributeName="r" values="12;18;12" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Label */}
        <text x="800" y="680" textAnchor="middle" fill="#00d9ff" fontSize="64" fontWeight="bold" filter="url(#glow)">
          意图型
        </text>

        {/* Description points */}
        <text x="640" y="780" fill="#e2e8f0" fontSize="36">• 自然对话</text>
        <text x="640" y="840" fill="#e2e8f0" fontSize="36">• 智能生成</text>
        <text x="640" y="900" fill="#e2e8f0" fontSize="36">• 自主执行</text>
        <text x="640" y="960" fill="#e2e8f0" fontSize="36">• 动态界面</text>

        {/* Check mark */}
        <circle cx="800" cy="1140" r="50" fill="#48bb78" opacity="0.2" />
        <text x="800" y="1160" textAnchor="middle" fill="#48bb78" fontSize="72" fontWeight="bold">✓</text>
      </g>

      {/* Arrow pointing right */}
      <g opacity={arrowProgress}>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#feca57" />
          </marker>
        </defs>
        <line
          x1={380 + arrowProgress * 50}
          y1="1400"
          x2={580 + arrowProgress * 100}
          y2="1400"
          stroke="#feca57"
          strokeWidth="8"
          markerEnd="url(#arrowhead)"
          filter="url(#glow)"
        />
        <text
          x="540"
          y="1500"
          textAnchor="middle"
          fill="#feca57"
          fontSize="44"
          opacity={arrowProgress}
        >
          转型方向
        </text>
      </g>

      {/* Bottom insight */}
      <text
        x="540"
        y="1750"
        textAnchor="middle"
        fill="#a0aec0"
        fontSize="40"
        opacity={Math.max(0, (progress - 0.7) * 3)}
      >
        从"告诉系统怎么做"到"告诉系统想要什么"
      </text>
    </g>
  );
};

// Scene 3: Radar Chart Animation
const Scene3: React.FC<{ progress: number }> = ({ progress }) => {
  const centerX = 540;
  const centerY = 900;
  const maxRadius = 350;

  const titleOpacity = Math.min(1, progress * 4);
  const gridOpacity = Math.min(1, progress * 3);
  const radarProgress = Math.min(1, Math.max(0, (progress - 0.1) * 1.5));
  const labelProgress = Math.min(1, Math.max(0, (progress - 0.3) * 2));
  const pulsePhase = progress * 10;

  // Generate radar points
  const radarPoints = PILLARS.map((pillar, i) => {
    const angle = (pillar.angle * Math.PI) / 180;
    const targetRadius = maxRadius * (0.7 + (i % 2) * 0.2);
    const currentRadius = targetRadius * radarProgress;
    return {
      x: centerX + Math.cos(angle) * currentRadius,
      y: centerY + Math.sin(angle) * currentRadius,
      labelX: centerX + Math.cos(angle) * (maxRadius + 80),
      labelY: centerY + Math.sin(angle) * (maxRadius + 80),
      name: pillar.name,
    };
  });

  const radarPath = radarPoints.map((p, i) =>
    `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  ).join(' ') + ' Z';

  return (
    <g>
      {/* Title */}
      <text
        x="540"
        y="200"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="72"
        fontWeight="bold"
        opacity={titleOpacity}
      >
        AI Native 五大支柱
      </text>
      <text
        x="540"
        y="280"
        textAnchor="middle"
        fill="#a0aec0"
        fontSize="44"
        opacity={titleOpacity}
      >
        核心能力雷达图
      </text>

      {/* Grid circles */}
      {[0.25, 0.5, 0.75, 1].map((scale, i) => (
        <circle
          key={i}
          cx={centerX}
          cy={centerY}
          r={maxRadius * scale}
          fill="none"
          stroke="#4a5568"
          strokeWidth="1"
          strokeDasharray="5,5"
          opacity={gridOpacity * 0.5}
        />
      ))}

      {/* Grid lines to vertices */}
      {PILLARS.map((pillar, i) => {
        const angle = (pillar.angle * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={centerX}
            y1={centerY}
            x2={centerX + Math.cos(angle) * maxRadius}
            y2={centerY + Math.sin(angle) * maxRadius}
            stroke="#4a5568"
            strokeWidth="1"
            opacity={gridOpacity * 0.5}
          />
        );
      })}

      {/* Radar area */}
      <path
        d={radarPath}
        fill="url(#radarGradient)"
        fillOpacity="0.4"
        stroke="url(#radarGradient)"
        strokeWidth="4"
        filter="url(#glow)"
      />

      {/* Radar points */}
      {radarPoints.map((point, i) => (
        <g key={i}>
          <circle
            cx={point.x}
            cy={point.y}
            r={12 + Math.sin(pulsePhase + i) * 4}
            fill="#667eea"
            filter="url(#glow)"
          />
          <circle
            cx={point.x}
            cy={point.y}
            r={6}
            fill="#ffffff"
          />
        </g>
      ))}

      {/* Labels */}
      {radarPoints.map((point, i) => (
        <g key={i} opacity={labelProgress}>
          <text
            x={point.labelX}
            y={point.labelY}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="48"
            fontWeight="bold"
          >
            {point.name}
          </text>
        </g>
      ))}

      {/* Center icon */}
      <circle
        cx={centerX}
        cy={centerY}
        r={50}
        fill="#1a1a3e"
        stroke="#667eea"
        strokeWidth="3"
      />
      <text
        x={centerX}
        y={centerY + 15}
        textAnchor="middle"
        fill="#ffffff"
        fontSize="36"
        fontWeight="bold"
      >
        AI
      </text>

      {/* Animated rings */}
      {[0, 1, 2].map((i) => {
        const ringProgress = (progress * 2 + i * 0.3) % 1;
        return (
          <circle
            key={i}
            cx={centerX}
            cy={centerY}
            r={50 + ringProgress * 100}
            fill="none"
            stroke="#667eea"
            strokeWidth="2"
            opacity={(1 - ringProgress) * 0.5}
          />
        );
      })}

      {/* Bottom description */}
      <g opacity={Math.max(0, (progress - 0.6) * 2.5)}>
        <text x="540" y="1500" textAnchor="middle" fill="#e2e8f0" fontSize="40">
          这五大能力相互协作
        </text>
        <text x="540" y="1560" textAnchor="middle" fill="#feca57" fontSize="44" fontWeight="bold">
          构建真正的 AI Native 应用
        </text>
      </g>

      {/* Pillar descriptions with staggered animation */}
      {progress > 0.7 && (
        <g opacity={Math.min(1, (progress - 0.7) * 4)}>
          <rect x="100" y="1650" width="880" height="200" rx="20" fill="#1a1a3e" opacity="0.8" />
          <text x="540" y="1720" textAnchor="middle" fill="#a0aec0" fontSize="32">
            记忆 - 上下文感知 | 生成 - 内容创造 | Agent - 自主决策
          </text>
          <text x="540" y="1780" textAnchor="middle" fill="#a0aec0" fontSize="32">
            多模态 - 全感知交互 | 自适应 - 个性化进化
          </text>
        </g>
      )}
    </g>
  );
};

// Scene 4: Growth Curve & CTA
const Scene4: React.FC<{ progress: number }> = ({ progress }) => {
  const titleOpacity = Math.min(1, progress * 4);
  const chartProgress = Math.min(1, Math.max(0, (progress - 0.1) * 1.5));
  const ctaProgress = Math.max(0, (progress - 0.6) * 2.5);

  // Chart dimensions
  const chartX = 120;
  const chartY = 400;
  const chartWidth = 840;
  const chartHeight = 700;

  // Scale data to chart
  const maxValue = Math.max(...MARKET_DATA.map(d => d.value));
  const points = MARKET_DATA.map((d, i) => ({
    x: chartX + (i / (MARKET_DATA.length - 1)) * chartWidth,
    y: chartY + chartHeight - (d.value / maxValue) * chartHeight,
    year: d.year,
    value: d.value,
  }));

  // Create curve path with animation
  const visiblePoints = points.filter((_, i) => i / points.length <= chartProgress);
  const curvePath = visiblePoints.length > 1
    ? visiblePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
    : '';

  // Area path for fill
  const areaPath = visiblePoints.length > 1
    ? curvePath + ` L ${visiblePoints[visiblePoints.length - 1].x} ${chartY + chartHeight} L ${chartX} ${chartY + chartHeight} Z`
    : '';

  return (
    <g>
      {/* Title */}
      <text
        x="540"
        y="150"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="68"
        fontWeight="bold"
        opacity={titleOpacity}
      >
        AI Native 市场爆发
      </text>
      <text
        x="540"
        y="230"
        textAnchor="middle"
        fill="#a0aec0"
        fontSize="40"
        opacity={titleOpacity}
      >
        全球市场规模 (十亿美元)
      </text>

      {/* Chart background */}
      <rect
        x={chartX - 20}
        y={chartY - 20}
        width={chartWidth + 40}
        height={chartHeight + 80}
        rx="20"
        fill="#0f0f23"
        opacity="0.5"
      />

      {/* Grid lines */}
      {[0.25, 0.5, 0.75, 1].map((scale, i) => (
        <g key={i}>
          <line
            x1={chartX}
            y1={chartY + chartHeight * (1 - scale)}
            x2={chartX + chartWidth}
            y2={chartY + chartHeight * (1 - scale)}
            stroke="#4a5568"
            strokeWidth="1"
            strokeDasharray="5,5"
            opacity="0.3"
          />
          <text
            x={chartX - 15}
            y={chartY + chartHeight * (1 - scale) + 5}
            textAnchor="end"
            fill="#a0aec0"
            fontSize="28"
          >
            {Math.round(maxValue * scale)}
          </text>
        </g>
      ))}

      {/* Area fill */}
      <path
        d={areaPath}
        fill="url(#curveGradient)"
        fillOpacity="0.3"
      />

      {/* Curve line */}
      <path
        d={curvePath}
        fill="none"
        stroke="url(#curveGradient)"
        strokeWidth="6"
        strokeLinecap="round"
        filter="url(#glow)"
      />

      {/* Data points */}
      {visiblePoints.map((point, i) => (
        <g key={i}>
          <circle
            cx={point.x}
            cy={point.y}
            r={i === visiblePoints.length - 1 ? 16 : 10}
            fill="#0f0f23"
            stroke="url(#curveGradient)"
            strokeWidth="4"
          />
          {i === visiblePoints.length - 1 && chartProgress > 0.8 && (
            <>
              <circle
                cx={point.x}
                cy={point.y}
                r={25 + Math.sin(progress * 10) * 5}
                fill="none"
                stroke="#ff4081"
                strokeWidth="2"
                opacity="0.5"
              />
              <text
                x={point.x}
                y={point.y - 45}
                textAnchor="middle"
                fill="#ff4081"
                fontSize="36"
                fontWeight="bold"
                filter="url(#glow)"
              >
                ${point.value}B
              </text>
            </>
          )}
        </g>
      ))}

      {/* Year labels */}
      {points.map((point, i) => (
        <text
          key={i}
          x={point.x}
          y={chartY + chartHeight + 50}
          textAnchor="middle"
          fill="#a0aec0"
          fontSize="32"
          opacity={chartProgress > i / points.length ? 1 : 0.3}
        >
          {point.year}
        </text>
      ))}

      {/* Growth indicator */}
      {chartProgress > 0.5 && (
        <g opacity={Math.min(1, (chartProgress - 0.5) * 4)}>
          <text
            x={chartX + chartWidth - 100}
            y={chartY + 80}
            textAnchor="middle"
            fill="#48bb78"
            fontSize="56"
            fontWeight="bold"
            filter="url(#glow)"
          >
            ↑ 56x
          </text>
          <text
            x={chartX + chartWidth - 100}
            y={chartY + 130}
            textAnchor="middle"
            fill="#48bb78"
            fontSize="32"
          >
            增长
          </text>
        </g>
      )}

      {/* CTA Section */}
      <g opacity={ctaProgress}>
        {/* Background glow */}
        <ellipse
          cx="540"
          cy="1550"
          rx={300 + Math.sin(progress * 8) * 20}
          ry={100 + Math.sin(progress * 8) * 10}
          fill="#ff4081"
          opacity="0.15"
          filter="url(#strongGlow)"
        />

        {/* Question */}
        <text
          x="540"
          y="1450"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="48"
        >
          你准备好拥抱 AI Native 了吗？
        </text>

        {/* CTA Button */}
        <rect
          x="240"
          y="1500"
          width="600"
          height="120"
          rx="60"
          fill="url(#curveGradient)"
          filter="url(#glow)"
        />
        <text
          x="540"
          y="1580"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="56"
          fontWeight="bold"
        >
          评论区告诉我！
        </text>

        {/* Animated arrows */}
        {[0, 1, 2].map((i) => (
          <text
            key={i}
            x={540 + (i - 1) * 220}
            y={1700 + Math.sin(progress * 10 + i) * 10}
            textAnchor="middle"
            fill="#feca57"
            fontSize="60"
            opacity={0.6 + Math.sin(progress * 8 + i) * 0.4}
          >
            👇
          </text>
        ))}

        {/* Subscribe hint */}
        <text
          x="540"
          y="1820"
          textAnchor="middle"
          fill="#a0aec0"
          fontSize="36"
        >
          关注 + 点赞，获取更多 AI 干货！
        </text>
      </g>
    </g>
  );
};

export default AINativeVideo;
