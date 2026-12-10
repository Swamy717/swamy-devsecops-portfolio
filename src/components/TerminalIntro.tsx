import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { motion } from 'motion/react';

type TabKey = 'profile' | 'devops' | 'soc';

interface TerminalLine {
  prompt?: string;
  text: string;
  tone?: 'command' | 'output' | 'accent' | 'emerald' | 'muted';
}

const TERMINAL_TABS: Record<TabKey, { label: string; filename: string; lines: TerminalLine[] }> = {
  profile: {
    label: 'Profile',
    filename: 'intro.sh',
    lines: [
      { prompt: 'swamy@bengaluru:~$', text: 'whoami', tone: 'command' },
      { text: 'Swamy — Aspiring DevOps, DevSecOps & Cybersecurity Engineer', tone: 'accent' },
      { prompt: 'swamy@bengaluru:~$', text: 'cat credentials.txt', tone: 'command' },
      { text: 'Degree        : B.Tech CS (Cybersecurity), Garden City Univ (2026)', tone: 'output' },
      { text: 'Certification : EC-Council Certified SOC Analyst (CSA)', tone: 'emerald' },
      { text: 'Additional    : Cisco Threat Investigation · IBM GenAI Dev', tone: 'output' },
      { prompt: 'swamy@bengaluru:~$', text: 'echo $TARGET_ROLES', tone: 'command' },
      { text: 'DevOps Fresher | DevSecOps | SOC Analyst L1 | Cloud Security', tone: 'output' },
      { prompt: 'swamy@bengaluru:~$', text: 'status --availability', tone: 'command' },
      { text: 'Open to Work — Bengaluru, India (Ready to Contribute)', tone: 'emerald' },
    ],
  },
  devops: {
    label: 'DevOps',
    filename: 'primecart.dockerfile',
    lines: [
      { prompt: 'swamy@lab:~/primecart$', text: 'cat Dockerfile', tone: 'command' },
      { text: 'FROM python:3.11-slim', tone: 'accent' },
      { text: 'WORKDIR /app', tone: 'output' },
      { text: 'COPY requirements.txt .', tone: 'output' },
      { text: 'RUN pip install --no-cache-dir -r requirements.txt', tone: 'output' },
      { text: 'COPY . .', tone: 'output' },
      { text: 'EXPOSE 5000', tone: 'muted' },
      { text: 'CMD ["python", "app.py"]', tone: 'emerald' },
      { prompt: 'swamy@lab:~/primecart$', text: 'docker build -t primecart:latest .', tone: 'command' },
      { text: 'Image packaged cleanly with Git + Docker Hub workflow.', tone: 'emerald' },
    ],
  },
  soc: {
    label: 'SIEM Lab',
    filename: 'threat-hunt.spl',
    lines: [
      { prompt: 'soc@splunk:~$', text: 'cat detect_powershell_bruteforce.spl', tone: 'command' },
      { text: 'index=windows sourcetype=XmlWinEventLog:Sysmon EventCode=1', tone: 'accent' },
      { text: '| search Image="*powershell.exe" CommandLine="*-enc*"', tone: 'output' },
      { text: '| stats count by Computer, User, CommandLine', tone: 'output' },
      { prompt: 'soc@splunk:~$', text: 'cat detect_failed_logons.spl', tone: 'command' },
      { text: 'index=security EventCode=4625 | stats count by src_ip', tone: 'accent' },
      { text: '| where count >= 5 | sort - count', tone: 'output' },
      { text: 'Mapped to MITRE ATT&CK: T1110 (Brute Force) & T1059.001', tone: 'emerald' },
    ],
  },
};

export default function TerminalIntro() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [visibleCount, setVisibleCount] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const currentTab = TERMINAL_TABS[activeTab];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisibleCount(currentTab.lines.length);
      return;
    }

    setVisibleCount(0);
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      setVisibleCount(idx);
      if (idx >= currentTab.lines.length) {
        window.clearInterval(interval);
      }
    }, 140);

    return () => window.clearInterval(interval);
  }, [activeTab, currentTab.lines.length]);

  const handleReplay = () => {
    setVisibleCount(0);
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      setVisibleCount(idx);
      if (idx >= currentTab.lines.length) {
        window.clearInterval(interval);
      }
    }, 115);
  };

  const handleCopy = async () => {
    const rawText = currentTab.lines
      .map((l) => (l.prompt ? `${l.prompt} ${l.text}` : l.text))
      .join('\n');
    try {
      await navigator.clipboard.writeText(rawText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 text-slate-100 shadow-[0_24px_64px_-24px_rgba(15,23,42,0.5)] dark:border-slate-800/90 dark:bg-[#080E1E]/92 dark:shadow-[0_24px_64px_-20px_rgba(6,182,212,0.16)] backdrop-blur-xl"
    >
      {/* Window Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-900/80 px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <TerminalIcon className="h-4 w-4 shrink-0 text-cyan-400" />
          <span className="truncate font-mono text-xs font-medium text-slate-300">
            {currentTab.filename}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay terminal animation"
            title="Replay"
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy terminal snippet"
            title="Copy snippet"
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Interactive Script Selector Tabs */}
      <div
        role="tablist"
        aria-label="Terminal view mode"
        className="flex items-center gap-1 border-b border-slate-800/80 bg-slate-950/60 px-3 py-2"
      >
        {(Object.keys(TERMINAL_TABS) as TabKey[]).map((key) => {
          const selected = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(key)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selected
                  ? 'bg-cyan-500/15 text-cyan-300'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
              }`}
            >
              {TERMINAL_TABS[key].label}
            </button>
          );
        })}
      </div>

      {/* Terminal Output Body */}
      <div className="flex-1 space-y-2.5 overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed">
        {currentTab.lines.slice(0, visibleCount).map((line, i) => (
          <div key={`${activeTab}-${i}`} className="flex flex-wrap items-baseline gap-x-2">
            {line.prompt && (
              <span className="select-none font-medium text-blue-400 shrink-0">
                {line.prompt}
              </span>
            )}
            <span
              className={
                line.tone === 'command'
                  ? 'text-slate-100 font-medium'
                  : line.tone === 'accent'
                    ? 'text-cyan-300'
                    : line.tone === 'emerald'
                      ? 'text-emerald-400'
                      : line.tone === 'muted'
                        ? 'text-slate-400'
                        : 'text-slate-300'
              }
            >
              {line.text}
            </span>
          </div>
        ))}

        {/* Active blinking prompt */}
        <div className="flex items-center gap-2 pt-1 text-slate-400">
          <span className="select-none text-blue-400">swamy@bengaluru:~$</span>
          <span
            aria-hidden="true"
            className="animate-caret inline-block h-4 w-2 bg-cyan-400"
          />
        </div>
      </div>
    </motion.div>
  );
}
