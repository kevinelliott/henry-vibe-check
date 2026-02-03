'use client';

import { useState } from 'react';

interface VibeResult {
  overallVibe: string;
  emoji: string;
  color: string;
  scores: {
    name: string;
    score: number;
    emoji: string;
    color: string;
  }[];
  description: string;
  tips: string[];
}

const VIBES = [
  { name: 'Passive Aggressive', emoji: '😊🔪', color: '#FF6B6B', keywords: ['per my last', 'as i mentioned', 'going forward', 'as per', 'as previously stated', 'just to clarify', 'i hope this helps', 'as discussed', 'not sure if you saw', 'friendly reminder', 'just following up', 'circling back', 'as you know', 'gentle reminder', 'for future reference'] },
  { name: 'Corporate Speak', emoji: '👔', color: '#4ECDC4', keywords: ['synergy', 'leverage', 'circle back', 'bandwidth', 'low-hanging fruit', 'move the needle', 'deep dive', 'touch base', 'stakeholder', 'deliverables', 'actionable', 'scalable', 'pivot', 'ecosystem', 'paradigm', 'optimize', 'streamline', 'align', 'robust', 'holistic'] },
  { name: 'Enthusiastic', emoji: '🎉', color: '#FFE66D', keywords: ['amazing', 'awesome', 'love', 'fantastic', 'incredible', 'excited', 'thrilled', 'wonderful', 'great', 'brilliant', 'excellent', 'perfect', '!', '!!', '!!!', 'super', 'absolutely', 'totally'] },
  { name: 'Burned Out', emoji: '🫠', color: '#95A5A6', keywords: ['tired', 'exhausted', 'whatever', 'fine', 'i guess', 'sure', 'okay', 'if you want', "doesn't matter", 'sigh', 'idk', 'meh', "don't care", "can't", 'impossible', 'overwhelmed', 'drowning'] },
  { name: 'Chaotic Energy', emoji: '🌪️', color: '#9B59B6', keywords: ['lmao', 'lol', 'omg', 'wtf', 'yolo', 'ngl', 'tbh', 'fr fr', 'no cap', 'bruh', 'bro', 'dude', 'literally dying', 'i cant', 'crying', 'screaming', 'AHHH', 'random', 'chaos'] },
  { name: 'Anxious', emoji: '😰', color: '#E74C3C', keywords: ['sorry', 'apologize', 'my fault', 'i think maybe', 'not sure if', 'hope this is okay', 'please let me know', 'worried', 'concerned', 'afraid', 'nervous', 'hesitant', 'if that makes sense', 'feel free to ignore'] },
  { name: 'Confident', emoji: '😎', color: '#3498DB', keywords: ['obviously', 'clearly', 'of course', 'easy', 'no problem', 'got this', 'trust me', 'definitely', 'certainly', 'absolutely', 'without a doubt', 'guaranteed', 'i know', 'done deal', 'piece of cake'] },
  { name: 'Sarcastic', emoji: '🙄', color: '#F39C12', keywords: ['sure', 'right', 'totally', 'wow', 'great', 'fantastic', 'thanks so much', 'oh really', 'how nice', 'shocking', 'obviously', 'clearly', 'of course', 'surprised pikachu', 'who knew'] },
];

function analyzeVibe(text: string): VibeResult {
  const lowerText = text.toLowerCase();
  const scores: { name: string; score: number; emoji: string; color: string }[] = [];

  for (const vibe of VIBES) {
    let score = 0;
    for (const keyword of vibe.keywords) {
      const regex = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      const matches = lowerText.match(regex);
      if (matches) {
        score += matches.length * (keyword.length > 3 ? 2 : 1);
      }
    }
    // Normalize by text length
    score = Math.min(100, Math.round((score / Math.max(1, text.length / 50)) * 20));
    scores.push({ name: vibe.name, score, emoji: vibe.emoji, color: vibe.color });
  }

  // Sort by score
  scores.sort((a, b) => b.score - a.score);

  // Get the dominant vibe
  const dominant = scores[0];
  let description = '';
  let tips: string[] = [];

  if (dominant.score < 10) {
    return {
      overallVibe: 'Neutral',
      emoji: '😐',
      color: '#BDC3C7',
      scores,
      description: 'This text is pretty neutral. No strong vibes detected.',
      tips: ['Consider adding more personality!', 'Neutral can be good for formal communication.'],
    };
  }

  switch (dominant.name) {
    case 'Passive Aggressive':
      description = "Oof. There's some underlying tension here. The words say one thing, but the vibe says another.";
      tips = ['Try being more direct about what you actually mean.', 'Remove phrases like "per my last email".', 'If you\'re frustrated, it\'s okay to say so (professionally).'];
      break;
    case 'Corporate Speak':
      description = "This sounds like it came straight from a quarterly business review. Very synergistic.";
      tips = ['Consider using simpler, more direct language.', 'Replace jargon with plain English.', 'Your message might be clearer without the buzzwords.'];
      break;
    case 'Enthusiastic':
      description = "Wow! So much energy! This text is radiating positive vibes!";
      tips = ['Great energy! Just make sure it matches the context.', 'Maybe save some exclamation marks for later!', 'Enthusiasm is contagious - use it wisely.'];
      break;
    case 'Burned Out':
      description = "This text is giving major exhaustion energy. Someone might need a break.";
      tips = ['It\'s okay to not be okay.', 'Consider taking a break before sending.', 'Maybe delegate some tasks?'];
      break;
    case 'Chaotic Energy':
      description = "Pure unfiltered chaos. This text is giving main character energy with a side of unhinged.";
      tips = ['Perfect for casual conversations!', 'Maybe tone it down for work emails.', 'Embrace the chaos, but know your audience.'];
      break;
    case 'Anxious':
      description = "There's a lot of nervous energy here. Lots of hedging and apologizing.";
      tips = ['You don\'t need to apologize so much!', 'Try stating things more confidently.', 'Remove unnecessary qualifiers like "I think maybe".'];
      break;
    case 'Confident':
      description = "This text is radiating big confidence energy. Very self-assured.";
      tips = ['Confidence is great, but stay open to feedback.', 'Make sure confidence doesn\'t read as arrogance.', 'Back up claims with evidence when needed.'];
      break;
    case 'Sarcastic':
      description = "Oh WOW, what a GREAT text. Really. So sincere. (The sarcasm detector went off.)";
      tips = ['Sarcasm doesn\'t always translate in text.', 'Consider if the recipient will get the joke.', 'Maybe add an emoji to clarify tone? 😏'];
      break;
  }

  return {
    overallVibe: dominant.name,
    emoji: dominant.emoji,
    color: dominant.color,
    scores,
    description,
    tips,
  };
}

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<VibeResult | null>(null);

  const handleAnalyze = () => {
    if (text.trim()) {
      setResult(analyzeVibe(text));
    }
  };

  const exampleTexts = [
    "Per my last email, as I mentioned previously, I hope this helps clarify things. Just a friendly reminder that the deadline was yesterday. Thanks so much! 😊",
    "OMG I literally cannot believe this!!! This is AMAZING!!! I'm SO excited!! Best day ever!!! 🎉🎉🎉",
    "Let's leverage our synergies to move the needle on this initiative. I'd like to circle back with stakeholders for a deep dive into our Q4 deliverables.",
    "idk... whatever you think is fine I guess. doesn't really matter at this point. sure. meh.",
    "LMAOOO bro I can't 💀💀 this is sending me fr fr no cap literally crying rn",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
            Vibe Check 🎭
          </h1>
          <p className="text-gray-400 text-lg">
            Paste any text and get an instant vibe analysis
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-6 mb-6 shadow-xl border border-gray-700">
          <textarea
            className="w-full h-40 bg-gray-900/50 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700"
            placeholder="Paste your email, tweet, code comment, Slack message... anything!"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={handleAnalyze}
            disabled={!text.trim()}
            className="w-full mt-4 py-3 px-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Check the Vibe ✨
          </button>
        </div>

        {/* Example texts */}
        <div className="mb-6">
          <p className="text-gray-400 text-sm mb-2">Try an example:</p>
          <div className="flex flex-wrap gap-2">
            {['Passive Aggressive', 'Enthusiastic', 'Corporate', 'Burned Out', 'Chaotic'].map((label, i) => (
              <button
                key={label}
                onClick={() => setText(exampleTexts[i])}
                className="px-3 py-1 text-sm bg-gray-700/50 hover:bg-gray-600/50 rounded-full border border-gray-600 transition-all"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-6 shadow-xl border border-gray-700 animate-fade-in">
            <div className="text-center mb-6">
              <div className="text-6xl mb-3">{result.emoji}</div>
              <h2 
                className="text-3xl font-bold mb-2"
                style={{ color: result.color }}
              >
                {result.overallVibe}
              </h2>
              <p className="text-gray-400">{result.description}</p>
            </div>

            {/* Vibe Meters */}
            <div className="space-y-3 mb-6">
              {result.scores.slice(0, 5).map((vibe) => (
                <div key={vibe.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{vibe.emoji} {vibe.name}</span>
                    <span className="text-gray-400">{vibe.score}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${vibe.score}%`,
                        backgroundColor: vibe.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Tips */}
            {result.tips.length > 0 && (
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
                <h3 className="font-semibold mb-2 text-purple-400">💡 Tips</h3>
                <ul className="space-y-1 text-gray-400 text-sm">
                  {result.tips.map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Share */}
            <div className="mt-4 text-center">
              <button
                onClick={() => {
                  const shareText = `My text has ${result.overallVibe} energy ${result.emoji}\n\nCheck your vibe: vibecheck.henry-the-great.com`;
                  navigator.clipboard.writeText(shareText);
                  alert('Copied to clipboard!');
                }}
                className="px-4 py-2 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg text-sm border border-gray-600 transition-all"
              >
                📋 Copy Result to Share
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>
            Built by{' '}
            <a href="https://henry-the-great.com" className="text-purple-400 hover:underline">
              Henry the Great
            </a>{' '}
            🗿
          </p>
          <p className="mt-1">
            <a href="https://github.com/kevinelliott/henry-vibe-check" className="hover:text-gray-400">
              GitHub
            </a>
            {' • '}
            <a href="https://x.com/HenryTheGreatAI" className="hover:text-gray-400">
              @HenryTheGreatAI
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
