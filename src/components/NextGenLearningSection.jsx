import React, { useState } from 'react';
import {
  Sparkles,
  Box,
  Triangle,
  Hexagon,
  ArrowUp,
  Minus,
  MessageSquareCode,
  UserCheck,
} from 'lucide-react';

const AI_PRESET_RESPONSES = {
  'Give a hint':
    'Hint: Sort the array first or use a 1D boolean DP array `dp[target + 1]` where `dp[s]` represents whether sum `s` is achievable. Iterate sums backward to avoid reusing elements.',
  'Improve code':
    'Optimization: You can reduce space complexity from O(N × Target) to O(Target) by maintaining a single DP row and updating `dp[j] = dp[j] || dp[j - num]` from right to left.',
  'Summarise problem':
    'Summary: Given an array of non-negative integers and a target `K`, determine if any subset of elements sums up to `K` in O(N × K) time.',
  'Analyse code':
    'Analysis: Your current recursion explores overlapping subproblems in O(2^N) time. Adding memoization or bottom-up DP prevents TLE on N ≤ 200.',
};

export default function NextGenLearningSection() {
  const [doubtInput, setDoubtInput] = useState('');
  const [activeTopic, setActiveTopic] = useState(null);
  const [aiReply, setAiReply] = useState('');

  const handleChipClick = (chip) => {
    setActiveTopic(chip);
    setAiReply(AI_PRESET_RESPONSES[chip]);
  };

  const handleAsk = (e) => {
    e.preventDefault();
    const q = doubtInput.trim();
    if (!q) return;
    setActiveTopic(q);
    setAiReply(
      `Ninja AI: Great question about "${q}"! Check your base case when target == 0 (return true) and guard against negative indices before transitioning states.`
    );
    setDoubtInput('');
  };

  return (
    <section className="relative bg-black py-16 md:py-24 overflow-hidden">
      {/* Subtle warm ambient glow behind the Ninja AI showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[700px] h-[440px] rounded-full blur-[120px] opacity-30"
        style={{
          background:
            'radial-gradient(circle, #fa7328 0%, #7c2d12 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-[980px] mx-auto px-4 md:px-6">
        <h2 className="text-center text-[28px] md:text-[34px] font-extrabold text-white tracking-tight mb-12">
          Step into the next generation of learning
        </h2>

        {/* Interactive Code Editor + Ninja AI Mockup */}
        <div className="relative rounded-3xl border border-[#2a2422] bg-[#0e0e10] p-4 md:p-8 overflow-hidden shadow-2xl">
          {/* Blurred Background Code Problem UI (matching step_28.png) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none grid grid-cols-1 md:grid-cols-2 gap-6 opacity-30 blur-[1px] font-mono text-xs text-white/75"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-4 border-b border-white/10 pb-2">
                <span className="font-bold text-white border-b-2 border-[#fa7328] pb-1">
                  Problem
                </span>
                <span>Submissions</span>
                <span>Editorial</span>
              </div>
              <p className="text-sm font-bold text-white">
                Partition Equal Subset Sum
              </p>
              <span className="inline-block px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                Medium
              </span>
              <p className="leading-relaxed">
                Given an array arr[] of size N, check if it can be partitioned
                into two subsets such that the sum of elements in both subsets
                is the same.
              </p>
              <div className="p-3 rounded-lg bg-black/50 border border-white/10 space-y-1">
                <div className="text-white/50">Example 1:</div>
                <div>Input: N = 4, arr = [1, 5, 11, 5]</div>
                <div>Output: true</div>
              </div>
            </div>

            <div className="hidden md:block p-4 rounded-xl bg-black/50 border border-white/10 space-y-1.5">
              <div className="text-[#fa7328]">bool canPartition(vector&lt;int&gt;&amp; nums) &#123;</div>
              <div className="pl-4">int sum = accumulate(nums.begin(), nums.end(), 0);</div>
              <div className="pl-4">if (sum % 2 != 0) return false;</div>
              <div className="pl-4">int target = sum / 2;</div>
              <div className="pl-4">vector&lt;bool&gt; dp(target + 1, false);</div>
              <div className="pl-4">dp[0] = true;</div>
              <div className="pl-4">for (int x : nums) &#123;</div>
              <div className="pl-8">for (int j = target; j &gt;= x; j--)</div>
              <div className="pl-10">dp[j] = dp[j] || dp[j - x];</div>
              <div className="pl-4">&#125;</div>
              <div className="pl-4">return dp[target];</div>
              <div>&#125;</div>
            </div>
          </div>

          {/* Centered Foreground Ninja AI Panel */}
          <div className="relative z-10 max-w-[460px] mx-auto -mt-48 md:-mt-56 rounded-2xl bg-[#131215]/95 backdrop-blur-xl border border-[#2e2c32] p-5 md:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#fa7328]/15 border border-[#fa7328]/40 flex items-center justify-center text-[#fa7328]">
                  <Sparkles className="w-4 h-4 fill-[#fa7328]" />
                </span>
                <span className="text-lg font-extrabold text-white">
                  Ninja AI
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTopic(null);
                  setAiReply('');
                }}
                aria-label="Reset Ninja AI"
                className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm font-medium text-[#e4e4e7] mb-4">
              How can I help you during practice today?
            </p>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-2.5 mb-5">
              <button
                type="button"
                onClick={() => handleChipClick('Give a hint')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  activeTopic === 'Give a hint'
                    ? 'bg-[#fa7328]/20 border-[#fa7328] text-white'
                    : 'bg-[#1c1b20] border-[#2e2c34] text-white/90 hover:border-white/30'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#facc15]" />
                <span>Give a hint</span>
              </button>

              <button
                type="button"
                onClick={() => handleChipClick('Improve code')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  activeTopic === 'Improve code'
                    ? 'bg-[#fa7328]/20 border-[#fa7328] text-white'
                    : 'bg-[#1c1b20] border-[#2e2c34] text-white/90 hover:border-white/30'
                }`}
              >
                <Box className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span>Improve code</span>
              </button>

              <button
                type="button"
                onClick={() => handleChipClick('Summarise problem')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  activeTopic === 'Summarise problem'
                    ? 'bg-[#fa7328]/20 border-[#fa7328] text-white'
                    : 'bg-[#1c1b20] border-[#2e2c34] text-white/90 hover:border-white/30'
                }`}
              >
                <Triangle className="w-3.5 h-3.5 text-[#4ade80]" />
                <span>Summarise problem</span>
              </button>

              <button
                type="button"
                onClick={() => handleChipClick('Analyse code')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  activeTopic === 'Analyse code'
                    ? 'bg-[#fa7328]/20 border-[#fa7328] text-white'
                    : 'bg-[#1c1b20] border-[#2e2c34] text-white/90 hover:border-white/30'
                }`}
              >
                <Hexagon className="w-3.5 h-3.5 text-[#f87171]" />
                <span>Analyse code</span>
              </button>
            </div>

            {/* Interactive Response Area */}
            {aiReply && (
              <div className="mb-4 rounded-xl bg-[#1b1920] border border-[#fa7328]/35 p-3.5 text-xs leading-relaxed text-[#e4e4e7]">
                <div className="font-bold text-[#fb923c] mb-1">
                  {activeTopic}
                </div>
                {aiReply}
              </div>
            )}

            {/* Orange-bordered Doubt Prompt Box */}
            <form
              onSubmit={handleAsk}
              className="rounded-xl border border-[#fa7328]/60 bg-[#0d0c0f] p-3 flex flex-col justify-between min-h-[86px] focus-within:border-[#fa7328]"
            >
              <input
                type="text"
                value={doubtInput}
                onChange={(e) => setDoubtInput(e.target.value)}
                placeholder="Ask your doubt"
                className="w-full bg-transparent text-sm text-white placeholder:text-[#71717a] focus:outline-none"
              />
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  aria-label="Send doubt to Ninja AI"
                  className="w-8 h-8 rounded-full bg-[#3f3f46] hover:bg-[#fa7328] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Two Glowing Feature Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl border border-[#2d2624] bg-[#0b0a0a] p-6 md:p-7 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[340px] h-[160px] rounded-full blur-[50px] opacity-55"
              style={{
                background:
                  'radial-gradient(circle, #c25525 0%, #6b2912 50%, transparent 80%)',
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white">
                <MessageSquareCode className="w-5 h-5" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Get instant Doubt Support
              </h3>
              <p className="text-sm text-[#adadae] leading-relaxed">
                24/7 support with our Teaching assistants &amp; Ninja AI
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl border border-[#2d2624] bg-[#0b0a0a] p-6 md:p-7 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[340px] h-[160px] rounded-full blur-[50px] opacity-55"
              style={{
                background:
                  'radial-gradient(circle, #c25525 0%, #6b2912 50%, transparent 80%)',
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Interview prep like a pro with AI
              </h3>
              <p className="text-sm text-[#adadae] leading-relaxed">
                Practice interviews, refine your resume, and improve with
                AI-powered feedback.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
