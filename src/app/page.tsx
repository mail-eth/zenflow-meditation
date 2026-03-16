'use client';

import { useState, useEffect, useRef } from 'react';

interface Track {
  id: number;
  name: string;
  category: string;
  src: string;
}

const tracks: Track[] = [
  { id: 1, name: "Gentle Rain", category: "Nature", src: "https://cdn.pixabay.com/audio/2022/05/16/audio_1333a89a72.mp3" },
  { id: 2, name: "Forest Birds", category: "Nature", src: "https://cdn.pixabay.com/audio/2022/03/10/audio_c6f4e2a7f2.mp3" },
  { id: 3, name: "Ocean Waves", category: "Nature", src: "https://cdn.pixabay.com/audio/2024/06/17/audio_70a57e4f05.mp3" },
  { id: 4, name: "Peaceful Piano", category: "Music", src: "https://cdn.pixabay.com/audio/2024/02/14/audio_68b74488e8.mp3" },
  { id: 5, name: "Meditation Bowl", category: "Music", src: "https://cdn.pixabay.com/audio/2024/03/18/audio_2a6e4b8b4f.mp3" },
  { id: 6, name: "White Noise", category: "Ambient", src: "https://cdn.pixabay.com/audio/2022/10/30/audio_1ed7d506d6.mp3" },
];

const breathingPattern = {
  inhale: 4,
  hold: 4,
  exhale: 4,
  holdAfterExhale: 4,
};

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [volume, setVolume] = useState(70);
  const [timer, setTimer] = useState(5);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale' | 'holdAfterExhale'>('inhale');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const filteredTracks = selectedCategory 
    ? tracks.filter(t => t.category === selectedCategory)
    : tracks;

  useEffect(() => {
    if (isTimerActive && timer > 0) {
      timerRef.current = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setIsPlaying(false);
            setIsTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 60000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerActive, timer]);

  // Breathing exercise
  useEffect(() => {
    const breathe = () => {
      setBreathingPhase('inhale');
      setTimeout(() => {
        setBreathingPhase('hold');
        setTimeout(() => {
          setBreathingPhase('exhale');
          setTimeout(() => {
            setBreathingPhase('holdAfterExhale');
          }, breathingPattern.exhale * 1000);
        }, breathingPattern.hold * 1000);
      }, breathingPattern.inhale * 1000);
    };
    breathe();
    const interval = setInterval(breathe, (breathingPattern.inhale + breathingPattern.hold + breathingPattern.exhale + breathingPattern.holdAfterExhale) * 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePlay = (track: Track) => {
    if (audioRef.current) {
      audioRef.current.src = track.src;
      audioRef.current.volume = volume / 100;
      audioRef.current.play();
      setIsPlaying(true);
      setCurrentTrack(track);
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const startTimer = () => {
    setTimer(5);
    setIsTimerActive(true);
  };

  const getBreathingText = () => {
    switch (breathingPhase) {
      case 'inhale': return 'Breathe In...';
      case 'hold': return 'Hold...';
      case 'exhale': return 'Breathe Out...';
      case 'holdAfterExhale': return 'Hold...';
    }
  };

  const getBreathingScale = () => {
    switch (breathingPhase) {
      case 'inhale': return 'scale-110';
      case 'hold': return 'scale-110';
      case 'exhale': return 'scale-100';
      case 'holdAfterExhale': return 'scale-100';
    }
  };

  return (
    <main className="min-h-screen bg-mesh relative overflow-hidden">
      {/* Floating particles */}
      <div className="particle" />
      <div className="particle" />
      <div className="particle" />

      {/* Audio element */}
      <audio ref={audioRef} loop />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-gradient">ZenFlow</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Find your inner peace with guided meditations and ambient sounds
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Music Player */}
          <div className="space-y-6">
            {/* Now Playing Card */}
            <div className="glass rounded-3xl p-8 glow-purple">
              <div className="text-center">
                <div className={`w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center ${isPlaying ? 'animate-pulse-soft' : ''}`}>
                  <svg className="w-24 h-24 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold mb-2">
                  {currentTrack ? currentTrack.name : 'Select a track'}
                </h3>
                <p className="text-gray-400 mb-6">
                  {currentTrack ? currentTrack.category : 'Choose from the list below'}
                </p>
                
                {/* Controls */}
                <div className="flex items-center justify-center gap-6 mb-6">
                  <button 
                    onClick={togglePlay}
                    disabled={!currentTrack}
                    className="w-16 h-16 rounded-full bg-purple-600 hover:bg-purple-500 flex items-center justify-center transition-all btn-glow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPlaying ? (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Volume */}
                <div className="flex items-center gap-4 justify-center">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                  </svg>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-32"
                  />
                  <span className="text-gray-400 w-8">{volume}</span>
                </div>
              </div>
            </div>

            {/* Timer */}
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Sleep Timer</h3>
                <span className="text-3xl font-bold text-purple-400">{timer} min</span>
              </div>
              <button
                onClick={startTimer}
                disabled={isTimerActive}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all btn-glow disabled:opacity-50"
              >
                {isTimerActive ? 'Timer Active' : 'Start 5 Min Timer'}
              </button>
            </div>
          </div>

          {/* Right Column - Track List & Breathing */}
          <div className="space-y-6">
            {/* Breathing Exercise */}
            <div className="glass rounded-3xl p-8 text-center">
              <h3 className="text-xl font-semibold mb-6">Breathing Exercise</h3>
              <div className="relative w-40 h-40 mx-auto mb-6">
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/50 to-cyan-500/50 blur-xl ${getBreathingScale()} transition-all duration-[4000ms]`} />
                <div className={`absolute inset-4 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center ${getBreathingScale()} transition-all duration-[4000ms]`}>
                  <span className="text-2xl font-semibold">{getBreathingText()}</span>
                </div>
              </div>
              <p className="text-gray-400">4-4-4-4 Breathing Pattern</p>
            </div>

            {/* Track List */}
            <div className="glass rounded-3xl p-6">
              <div className="flex gap-2 mb-4 flex-wrap">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${!selectedCategory ? 'bg-purple-600' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  All
                </button>
                {['Nature', 'Music', 'Ambient'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm transition-all ${selectedCategory === cat ? 'bg-purple-600' : 'bg-white/5 hover:bg-white/10'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredTracks.map(track => (
                  <button
                    key={track.id}
                    onClick={() => handlePlay(track)}
                    className={`w-full p-4 rounded-xl flex items-center justify-between transition-all ${
                      currentTrack?.id === track.id 
                        ? 'bg-purple-600/30 border border-purple-500/50' 
                        : 'bg-white/5 hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <p className="font-medium">{track.name}</p>
                        <p className="text-sm text-gray-400">{track.category}</p>
                      </div>
                    </div>
                    {currentTrack?.id === track.id && isPlaying && (
                      <div className="flex gap-1">
                        <span className="w-1 h-4 bg-purple-500 rounded animate-pulse" style={{ animationDelay: '0s' }} />
                        <span className="w-1 h-4 bg-purple-500 rounded animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <span className="w-1 h-4 bg-purple-500 rounded animate-pulse" style={{ animationDelay: '0.4s' }} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500">
          <p>© 2026 ZenFlow. Find your peace.</p>
        </footer>
      </div>
    </main>
  );
}
