import React, { useState, useEffect } from 'react';

const ChristmasGreeting = () => {
  const [surprised, setSurprised] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [snowflakes, setSnowflakes] = useState([]);
  const [confetti, setConfetti] = useState([]);
  const [showFireworks, setShowFireworks] = useState(false);
  const [santaFlying, setSantaFlying] = useState(false);
  const [giftBoxes, setGiftBoxes] = useState([]);
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [stars, setStars] = useState([]);
  const [balloons, setBalloons] = useState([]);
  const audioRef = React.useRef(null);

  // Generate twinkling stars
  useEffect(() => {
    const newStars = [];
    for (let i = 0; i < 50; i++) {
      newStars.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 1
      });
    }
    setStars(newStars);
  }, []);

  // Generate snowflakes
  useEffect(() => {
    const interval = setInterval(() => {
      const newSnowflake = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        duration: Math.random() * 3 + 5,
        opacity: Math.random(),
        size: Math.random() * 1.5 + 0.5
      };
      
      setSnowflakes(prev => [...prev, newSnowflake]);
      
      setTimeout(() => {
        setSnowflakes(prev => prev.filter(s => s.id !== newSnowflake.id));
      }, 8000);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Create confetti
  const createConfetti = () => {
    const colors = ['#ff6b6b', '#ffd700', '#4ecdc4', '#95e1d3', '#f38181', '#a29bfe', '#fd79a8'];
    const newConfetti = [];
    
    for (let i = 0; i < 150; i++) {
      newConfetti.push({
        id: Date.now() + i,
        left: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 2 + 2,
        delay: i * 20
      });
    }
    
    setConfetti(newConfetti);
    
    setTimeout(() => {
      setConfetti([]);
    }, 4500);
  };

  // Flying Santa
  const triggerSanta = () => {
    setSantaFlying(true);
    setTimeout(() => setSantaFlying(false), 5000);
  };

  // Fireworks
  const triggerFireworks = () => {
    setShowFireworks(true);
    setTimeout(() => setShowFireworks(false), 3000);
  };

  // Gift boxes falling
  const createGiftBoxes = () => {
    const newGifts = [];
    for (let i = 0; i < 15; i++) {
      newGifts.push({
        id: Date.now() + i,
        left: Math.random() * 100,
        emoji: ['🎁', '🎀', '🎈', '🎉'][Math.floor(Math.random() * 4)],
        duration: Math.random() * 2 + 3,
        delay: i * 100
      });
    }
    setGiftBoxes(newGifts);
    setTimeout(() => setGiftBoxes([]), 5000);
  };

  // Balloons rising
  const createBalloons = () => {
    const newBalloons = [];
    for (let i = 0; i < 20; i++) {
      newBalloons.push({
        id: Date.now() + i,
        left: Math.random() * 100,
        emoji: ['🎈', '🎊', '🎉'][Math.floor(Math.random() * 3)],
        duration: Math.random() * 3 + 4,
        delay: i * 50
      });
    }
    setBalloons(newBalloons);
    setTimeout(() => setBalloons([]), 7000);
  };

  const handleSurprise = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (!surprised) {
      createConfetti();
      setSurprised(true);
      
      // Extra snowfall
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const extraSnowflake = {
            id: Date.now() + Math.random() + i,
            left: Math.random() * 100,
            duration: Math.random() * 3 + 5,
            opacity: Math.random(),
            size: Math.random() * 1.5 + 0.5
          };
          setSnowflakes(prev => [...prev, extraSnowflake]);
        }, i * 100);
      }
    }

    // Multiple clicks unlock different surprises
    if (newCount === 2) {
      triggerSanta();
      createGiftBoxes();
    }
    if (newCount === 3) {
      triggerFireworks();
      createBalloons();
    }
    if (newCount >= 4) {
      setShowSecretMessage(true);
      createConfetti();
      triggerFireworks();
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
        setMusicPlaying(false);
      } else {
        audioRef.current.play().catch(err => {
          console.log('Audio play failed:', err);
        });
        setMusicPlaying(true);
      }
    }
  };

  return (
    <div className="christmas-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&family=Poppins:wght@300;400;600&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .christmas-app {
          font-family: 'Poppins', sans-serif;
          background: radial-gradient(ellipse at top, #0f2027 0%, #203a43 40%, #2c5364 100%);
          background-attachment: fixed;
          color: #fff;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }

        .christmas-app::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(255, 107, 107, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(46, 213, 115, 0.1) 0%, transparent 50%);
          pointer-events: none;
          z-index: 1;
        }

        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px;
          position: relative;
          z-index: 2;
        }

        .header {
          text-align: center;
          margin-bottom: 50px;
          animation: fadeInDown 1s ease;
        }

        .main-title {
          font-family: 'Mountains of Christmas', cursive;
          font-size: 3.5em;
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 25%, #ff6b6b 50%, #ffd700 75%, #ffed4e 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: none;
          margin-bottom: 20px;
          animation: glow 3s ease-in-out infinite, shimmer 4s linear infinite;
          filter: drop-shadow(0 0 30px rgba(255, 215, 0, 0.6)) drop-shadow(0 0 60px rgba(255, 107, 107, 0.4));
        }

        @keyframes glow {
          0%, 100% { 
            filter: drop-shadow(0 0 30px rgba(255, 215, 0, 0.6)) drop-shadow(0 0 60px rgba(255, 107, 107, 0.4));
          }
          50% { 
            filter: drop-shadow(0 0 50px rgba(255, 215, 0, 0.9)) drop-shadow(0 0 80px rgba(255, 107, 107, 0.7));
          }
        }

        @keyframes shimmer {
          to { background-position: 200% center; }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .christmas-tree {
          font-size: 5em;
          margin: 20px 0;
          display: inline-block;
          animation: sway 3s ease-in-out infinite;
          filter: drop-shadow(0 10px 30px rgba(46, 213, 115, 0.5));
        }

        @keyframes sway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }

        .quotes-section {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.04) 100%);
          backdrop-filter: blur(20px) saturate(180%);
          border-radius: 30px;
          padding: 50px;
          margin: 40px 0;
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.1),
            0 0 80px rgba(255, 215, 0, 0.1);
          animation: fadeIn 1.5s ease;
          position: relative;
          overflow: hidden;
        }

        .quotes-section::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.05) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .quote {
          font-size: 1.3em;
          font-style: italic;
          font-weight: 300;
          margin: 25px 0;
          padding: 25px 30px;
          background: linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%);
          border-left: 5px solid transparent;
          border-image: linear-gradient(180deg, #ff6b6b, #ffd700) 1;
          border-radius: 15px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          z-index: 1;
        }

        .quote::before {
          content: '"';
          position: absolute;
          left: 10px;
          top: -10px;
          font-size: 4em;
          color: rgba(255, 215, 0, 0.2);
          font-family: 'Mountains of Christmas', cursive;
        }

        .quote:hover {
          transform: translateX(15px) scale(1.02);
          background: linear-gradient(135deg, rgba(255, 107, 107, 0.2) 0%, rgba(255, 215, 0, 0.15) 100%);
          box-shadow: 
            0 10px 40px rgba(255, 215, 0, 0.3),
            inset 0 0 20px rgba(255, 255, 255, 0.1);
          border-left-color: #ffd700;
        }

        .message-section {
          text-align: center;
          background: linear-gradient(135deg, rgba(255, 107, 107, 0.25) 0%, rgba(255, 215, 0, 0.25) 100%);
          backdrop-filter: blur(20px) saturate(180%);
          padding: 50px;
          border-radius: 30px;
          margin: 40px 0;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.2),
            0 0 100px rgba(255, 107, 107, 0.2);
          animation: fadeInUp 2s ease;
          position: relative;
          overflow: hidden;
        }

        .message-section::after {
          content: '✨';
          position: absolute;
          font-size: 8em;
          top: -30px;
          right: -30px;
          opacity: 0.1;
          animation: sparkle 3s ease-in-out infinite;
        }

        @keyframes sparkle {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.1; }
          50% { transform: scale(1.2) rotate(180deg); opacity: 0.2; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .message-section p {
          font-size: 1.2em;
          line-height: 1.8;
          margin: 15px 0;
        }

        .message-section h2 {
          color: #ffd700;
          margin-bottom: 25px;
          font-family: 'Mountains of Christmas', cursive;
          font-size: 2.2em;
          text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
        }

        .surprise-btn {
          background: linear-gradient(135deg, #ff6b6b 0%, #c92a2a 50%, #ff6b6b 100%);
          background-size: 200% auto;
          color: white;
          font-size: 1.5em;
          font-weight: 600;
          padding: 20px 50px;
          border: none;
          border-radius: 60px;
          cursor: pointer;
          margin: 30px 0;
          box-shadow: 
            0 15px 35px rgba(255, 107, 107, 0.4),
            0 5px 15px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          animation: pulse 2s infinite, buttonShimmer 3s linear infinite;
          position: relative;
          overflow: hidden;
        }

        .surprise-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .surprise-btn:hover::before {
          width: 300px;
          height: 300px;
        }

        @keyframes buttonShimmer {
          to { background-position: 200% center; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .surprise-btn:hover {
          transform: scale(1.15) translateY(-5px);
          box-shadow: 
            0 20px 50px rgba(255, 107, 107, 0.6),
            0 10px 25px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
        }

        .hidden-message {
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffd700 100%);
          background-size: 200% auto;
          color: #1a472a;
          padding: 40px;
          border-radius: 25px;
          font-size: 1.6em;
          font-weight: 600;
          margin: 20px 0;
          box-shadow: 
            0 15px 50px rgba(255, 215, 0, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          animation: bounceIn 0.8s ease, messageShimmer 3s linear infinite;
          border: 3px solid rgba(255, 255, 255, 0.5);
        }

        @keyframes messageShimmer {
          to { background-position: 200% center; }
        }

        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }

        .music-control {
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, rgba(255, 107, 107, 0.95), rgba(201, 42, 42, 0.95));
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.3);
          padding: 15px 25px;
          border-radius: 50px;
          cursor: pointer;
          font-size: 1.2em;
          font-weight: 600;
          z-index: 1000;
          box-shadow: 
            0 8px 25px rgba(255, 107, 107, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
        }

        .music-control:hover {
          background: linear-gradient(135deg, rgba(255, 107, 107, 1), rgba(201, 42, 42, 1));
          transform: scale(1.15) rotate(5deg);
          box-shadow: 
            0 12px 35px rgba(255, 107, 107, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .snowflake {
          position: fixed;
          color: white;
          font-size: 1.5em;
          z-index: 1;
          pointer-events: none;
          filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.8));
        }

        .ornament {
          display: inline-block;
          font-size: 2.5em;
          margin: 0 15px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3));
        }

        .ornament:hover {
          transform: scale(1.4) rotate(20deg) translateY(-10px);
          filter: drop-shadow(0 0 30px #ffd700) drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4));
        }

        .confetti-piece {
          position: fixed;
          width: 12px;
          height: 12px;
          z-index: 999;
          pointer-events: none;
          border-radius: 2px;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }

        .lights-string {
          text-align: center;
          margin: 30px 0;
          font-size: 2.5em;
        }

        .light {
          display: inline-block;
          margin: 0 8px;
          filter: drop-shadow(0 0 15px currentColor);
        }

        .light-1 { animation: blink 1.5s infinite; }
        .light-2 { animation: blink 1.5s infinite 0.3s; }
        .light-3 { animation: blink 1.5s infinite 0.6s; }
        .light-4 { animation: blink 1.5s infinite 0.9s; }
        .light-5 { animation: blink 1.5s infinite 1.2s; }

        @keyframes blink {
          0%, 100% { opacity: 1; filter: brightness(1); }
          50% { opacity: 0.3; filter: brightness(0.5); }
        }

        .ornaments-row {
          text-align: center;
          margin: 30px 0;
        }

        .surprise-container {
          text-align: center;
        }

        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }

        @keyframes confettiFall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        .star {
          position: fixed;
          color: #ffd700;
          font-size: 0.8em;
          z-index: 1;
          pointer-events: none;
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }

        .flying-santa {
          position: fixed;
          font-size: 4em;
          z-index: 1000;
          animation: flySanta 5s linear;
          filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
        }

        @keyframes flySanta {
          0% {
            left: -10%;
            top: 20%;
          }
          100% {
            left: 110%;
            top: 10%;
          }
        }

        .firework {
          position: fixed;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          z-index: 998;
        }

        @keyframes fireworkBurst {
          0% {
            opacity: 1;
            transform: translate(0, 0);
          }
          100% {
            opacity: 0;
            transform: translate(var(--x), var(--y));
          }
        }

        .gift-box {
          position: fixed;
          font-size: 2.5em;
          z-index: 997;
          pointer-events: none;
          animation: giftFall linear;
        }

        @keyframes giftFall {
          0% {
            top: -10%;
            transform: rotate(0deg);
          }
          100% {
            top: 110%;
            transform: rotate(360deg);
          }
        }

        .balloon {
          position: fixed;
          font-size: 2em;
          z-index: 996;
          pointer-events: none;
          animation: balloonRise linear;
        }

        @keyframes balloonRise {
          0% {
            bottom: -10%;
            transform: translateX(0) rotate(0deg);
          }
          100% {
            bottom: 110%;
            transform: translateX(20px) rotate(20deg);
          }
        }

        .secret-message-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.5s ease;
        }

        .secret-message-box {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 60px;
          border-radius: 30px;
          text-align: center;
          max-width: 600px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          animation: scaleIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          border: 3px solid rgba(255, 255, 255, 0.3);
        }

        @keyframes scaleIn {
          0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        .secret-message-box h2 {
          font-size: 2.5em;
          margin-bottom: 20px;
          color: #ffd700;
          text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
        }

        .secret-message-box p {
          font-size: 1.4em;
          line-height: 1.8;
          color: white;
          margin: 15px 0;
        }

        .close-secret {
          background: linear-gradient(135deg, #ff6b6b, #c92a2a);
          color: white;
          border: none;
          padding: 15px 40px;
          border-radius: 50px;
          font-size: 1.2em;
          margin-top: 30px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }

        .close-secret:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 25px rgba(255, 107, 107, 0.5);
        }

        .ornament-shake {
          animation: shake 0.5s ease;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-10px) rotate(-10deg); }
          75% { transform: translateX(10px) rotate(10deg); }
        }

        .interactive-tree {
          font-size: 5em;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .interactive-tree:hover {
          transform: scale(1.15);
          filter: drop-shadow(0 10px 40px rgba(46, 213, 115, 0.8));
        }

        .interactive-tree:active {
          animation: treeBounce 0.5s ease;
        }

        @keyframes treeBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2) rotate(5deg); }
        }

        @media (max-width: 768px) {
          .main-title { font-size: 2em; }
          .quote { font-size: 1.1em; }
          .surprise-btn { font-size: 1.2em; padding: 15px 30px; }
          .message-section p { font-size: 1em; }
          .flying-santa { font-size: 3em; }
          .secret-message-box { padding: 40px 20px; max-width: 90%; }
          .secret-message-box h2 { font-size: 1.8em; }
          .secret-message-box p { font-size: 1.1em; }
        }
      `}</style>

      <button className="music-control" onClick={toggleMusic}>
        {musicPlaying ? '🔊' : '🔇'} Music
      </button>

      {/* Twinkling Stars */}
      {stars.map(star => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animation: `twinkle ${star.duration}s ease-in-out infinite ${star.delay}s`
          }}
        >
          ⭐
        </div>
      ))}

      {/* Background Music */}
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
      >
        <source src="/jingle-bells.mp3" type="audio/mpeg" />
        <source src="/jingle-bells.mp3" type="audio/mpeg"  />
      </audio>

      {/* Flying Santa */}
      {santaFlying && (
        <div className="flying-santa">
          🎅🛷
        </div>
      )}

      {/* Fireworks */}
      {showFireworks && (
        <>
          {[...Array(30)].map((_, i) => {
            const colors = ['#ff6b6b', '#ffd700', '#4ecdc4', '#a29bfe', '#fd79a8'];
            const angle = (i * 360) / 30;
            const distance = 150;
            const x = Math.cos(angle * Math.PI / 180) * distance;
            const y = Math.sin(angle * Math.PI / 180) * distance;
            
            return (
              <div
                key={`fw-${i}`}
                className="firework"
                style={{
                  left: '50%',
                  top: '30%',
                  backgroundColor: colors[i % colors.length],
                  '--x': `${x}px`,
                  '--y': `${y}px`,
                  animation: 'fireworkBurst 1s ease-out',
                  animationDelay: `${i * 0.03}s`
                }}
              />
            );
          })}
        </>
      )}

      {/* Gift Boxes Falling */}
      {giftBoxes.map(gift => (
        <div
          key={gift.id}
          className="gift-box"
          style={{
            left: `${gift.left}%`,
            animationDuration: `${gift.duration}s`,
            animationDelay: `${gift.delay}ms`
          }}
        >
          {gift.emoji}
        </div>
      ))}

      {/* Balloons Rising */}
      {balloons.map(balloon => (
        <div
          key={balloon.id}
          className="balloon"
          style={{
            left: `${balloon.left}%`,
            animationDuration: `${balloon.duration}s`,
            animationDelay: `${balloon.delay}ms`
          }}
        >
          {balloon.emoji}
        </div>
      ))}

      {/* Snowflakes */}
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}vw`,
            top: '-10px',
            fontSize: `${flake.size}em`,
            opacity: flake.opacity,
            animation: `fall ${flake.duration}s linear`
          }}
        >
          ❄️
        </div>
      ))}

      {/* Confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}vw`,
            top: '0',
            backgroundColor: piece.color,
            animation: `confettiFall ${piece.duration}s linear`,
            animationDelay: `${piece.delay}ms`
          }}
        />
      ))}

      <div className="container">
        <div className="header">
          <h1 className="main-title">🎄 Merry Christmas, Satwik! 🎄</h1>
          <div 
            className="christmas-tree interactive-tree" 
            onClick={() => {
              createGiftBoxes();
              const tree = document.querySelector('.interactive-tree');
              tree.classList.add('ornament-shake');
              setTimeout(() => tree.classList.remove('ornament-shake'), 500);
            }}
            title="Click me!"
          >
            🎄
          </div>
          <div className="lights-string">
            <span className="light light-1">🔴</span>
            <span className="light light-2">🟡</span>
            <span className="light light-3">🔵</span>
            <span className="light light-4">🟢</span>
            <span className="light light-5">🔴</span>
          </div>
        </div>

        <div className="quotes-section">
          <div className="quote">
            ✨ "Christmas is not a season. It's a feeling." ✨
          </div>
          <div className="quote">
            🌟 "May your days be merry, bright, and full of joy." 🌟
          </div>
          <div className="quote">
            💝 "The best gift around the Christmas tree is the presence of loved ones." 💝
          </div>
          <div className="quote">
            🎅 "Christmas waves a magic wand over this world, and behold, everything is softer and more beautiful." 🎅
          </div>
        </div>

        <div className="ornaments-row">
          <span className="ornament" onClick={() => createConfetti()}>🔔</span>
          <span className="ornament" onClick={() => triggerFireworks()}>⭐</span>
          <span className="ornament" onClick={() => createGiftBoxes()}>🎁</span>
          <span className="ornament" onClick={() => triggerSanta()}>🎅</span>
          <span className="ornament" onClick={() => createBalloons()}>❄️</span>
        </div>

        <div className="message-section">
          <h2>A Special Message for You, Satwik 💫</h2>
          <p>
            As the Christmas bells ring and snowflakes dance in the winter sky, 
            I wish you a season filled with boundless joy and magical moments.
          </p>
          <p>
            May this festive season bring you success in all your endeavors, 
            peace in your heart, and happiness that lasts throughout the coming year.
          </p>
          <p>
            You bring warmth and light to everyone around you, Satwik. 
            May your Christmas be as wonderful as the joy you spread to others! 🌟
          </p>
        </div>

        <div className="surprise-container">
          <button className="surprise-btn" onClick={handleSurprise}>
            {clickCount === 0 && 'Click for a Surprise 🎁'}
            {clickCount === 1 && '🎉 Wow! Click Again! 🎉'}
            {clickCount === 2 && '✨ More Magic Awaits! ✨'}
            {clickCount === 3 && '🎊 One More Time! 🎊'}
            {clickCount >= 4 && '🌟 Ultimate Magic Unlocked! 🌟'}
          </button>
          
          {surprised && (
            <div className="hidden-message">
              ✨🎄 You make this season brighter, Satwik! 🎄✨
              <br /><br />
              Your kindness and spirit light up the world like Christmas lights! 🌟
              {clickCount >= 2 && (
                <>
                  <br /><br />
                  🎅 Ho Ho Ho! Keep spreading joy! 🎁
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Secret Message Modal */}
      {showSecretMessage && (
        <div className="secret-message-overlay" onClick={() => setShowSecretMessage(false)}>
          <div className="secret-message-box" onClick={(e) => e.stopPropagation()}>
            <h2>🎄 Ultimate Christmas Blessing 🎄</h2>
            <p>
              Dear Satwik,
            </p>
            <p>
              You've unlocked the hidden treasure of Christmas magic! ✨
            </p>
            <p>
              May every day of your life be filled with the same wonder and joy 
              you've discovered here today. Your curiosity and enthusiasm make 
              the world a more magical place! 🌟
            </p>
            <p>
              Keep shining bright, keep spreading love, and remember - 
              the best gifts are the moments we share together! 🎁💝
            </p>
            <p style={{ fontSize: '2em', marginTop: '20px' }}>
              🎅🎄❄️⭐🎁🎊🎉
            </p>
            <button className="close-secret" onClick={() => setShowSecretMessage(false)}>
              Keep the Magic Alive! ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChristmasGreeting;