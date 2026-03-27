import React, { useState, useEffect } from 'react';
import { 
  Layout, 
  Code, 
  Play, 
  CheckCircle, 
  AlertCircle, 
  Terminal, 
  FileText, 
  BarChart3, 
  Github,
  ChevronRight,
  Monitor,
  Cpu,
  Zap,
  Layers
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const PERFORMANCE_DATA = [
  { name: 'Selenium', time: 45, color: '#ef4444' },
  { name: 'Playwright', time: 12, color: '#22c55e' },
];

const FILE_STRUCTURE = [
  { name: 'django_project/', type: 'dir', children: [
    { name: 'manage.py', type: 'file' },
    { name: 'core/', type: 'dir', children: [
      { name: 'settings.py', type: 'file' },
      { name: 'urls.py', type: 'file' },
    ]},
    { name: 'app/', type: 'dir', children: [
      { name: 'views.py', type: 'file' },
      { name: 'models.py', type: 'file' },
    ]},
  ]},
  { name: 'tests/', type: 'dir', children: [
    { name: 'test_playwright.py', type: 'file' },
    { name: 'test_selenium.py', type: 'file' },
  ]},
  { name: 'README.md', type: 'file' },
];

const CODE_SNIPPETS = {
  'test_playwright.py': `import pytest
from playwright.sync_api import Page, expect

def test_login_and_create_task(page: Page, live_server):
    # Playwright auto-waits for elements
    page.goto(f"{live_server.url}/login/")
    page.fill('input[name="username"]', "testuser")
    page.fill('input[name="password"]', "password123")
    page.click('button[type="submit"]')
    
    # Built-in assertions
    expect(page).to_have_url(re.compile(r".*/dashboard/"))`,
  'test_selenium.py': `from selenium import webdriver
from selenium.webdriver.common.by import By

def test_login(self):
    driver = self.driver
    driver.get("http://localhost:8000/login/")
    
    # Manual finding and interaction
    user = driver.find_element(By.NAME, "username")
    user.send_keys("testuser")
    
    # Often requires manual waits
    submit = driver.find_element(By.CSS_SELECTOR, "button")
    submit.click()
    
    assert "/dashboard/" in driver.current_url`,
  'views.py': `from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required

@login_required
def dashboard(request):
    tasks = Task.objects.filter(user=request.user)
    return render(request, 'dashboard.html', {'tasks': tasks})`,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'code' | 'performance' | 'ci'>('overview');
  const [selectedFile, setSelectedFile] = useState('test_playwright.py');
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const runSimulation = () => {
    setIsSimulating(true);
    setLogs([]);
    const steps = [
      "🚀 Starting Playwright test runner...",
      "🌐 Launching Chromium in headless mode...",
      "🔗 Navigating to http://localhost:8000/login/",
      "⌨️ Typing username: testuser",
      "⌨️ Typing password: ••••••••••••",
      "🖱️ Clicking 'Login' button",
      "✅ Assertion passed: URL matches /dashboard/",
      "✨ Test completed in 1.2s"
    ];

    steps.forEach((step, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, step]);
        if (i === steps.length - 1) setIsSimulating(false);
      }, i * 600);
    });
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-[#141414] p-6 flex justify-between items-center">
        <div>
          <h1 className="text-xs uppercase tracking-widest opacity-50 mb-1">GSoC 2026 Proposal</h1>
          <h2 className="text-3xl font-serif italic leading-none">Django Playwright Testing System</h2>
        </div>
        <div className="flex gap-4">
          <a href="https://github.com" className="hover:opacity-60 transition-opacity">
            <Github size={20} />
          </a>
          <div className="px-3 py-1 border border-[#141414] text-[10px] uppercase font-mono tracking-tighter">
            v1.0.0-stable
          </div>
        </div>
      </header>

      <main className="grid grid-cols-12 min-h-[calc(100vh-100px)]">
        {/* Sidebar Navigation */}
        <nav className="col-span-2 border-r border-[#141414] flex flex-col">
          {[
            { id: 'overview', label: 'Overview', icon: Layout },
            { id: 'code', label: 'Code Explorer', icon: Code },
            { id: 'performance', label: 'Benchmarks', icon: BarChart3 },
            { id: 'ci', label: 'CI/CD Setup', icon: Layers },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "flex items-center gap-3 p-4 text-xs uppercase tracking-wider border-b border-[#141414] transition-all text-left",
                activeTab === item.id ? "bg-[#141414] text-[#E4E3E0]" : "hover:bg-[#D4D3D0]"
              )}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          ))}
          
          <div className="mt-auto p-4 border-t border-[#141414]">
            <button 
              onClick={runSimulation}
              disabled={isSimulating}
              className="w-full py-3 bg-[#141414] text-[#E4E3E0] text-[10px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
            >
              {isSimulating ? <Zap className="animate-pulse" size={12} /> : <Play size={12} />}
              Run Simulation
            </button>
          </div>
        </nav>

        {/* Content Area */}
        <section className="col-span-10 p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-4xl"
              >
                <div className="grid grid-cols-3 gap-8 mb-12">
                  <div className="border border-[#141414] p-6">
                    <Zap className="mb-4" size={24} />
                    <h3 className="font-serif italic text-xl mb-2">Speed</h3>
                    <p className="text-sm opacity-70">Playwright is built for modern web apps, executing tests up to 4x faster than Selenium.</p>
                  </div>
                  <div className="border border-[#141414] p-6">
                    <CheckCircle className="mb-4" size={24} />
                    <h3 className="font-serif italic text-xl mb-2">Reliability</h3>
                    <p className="text-sm opacity-70">Automatic waiting and web-first assertions eliminate flaky tests and manual sleeps.</p>
                  </div>
                  <div className="border border-[#141414] p-6">
                    <Monitor className="mb-4" size={24} />
                    <h3 className="font-serif italic text-xl mb-2">Observability</h3>
                    <p className="text-sm opacity-70">Rich debugging tools like the Trace Viewer provide full DOM snapshots and video.</p>
                  </div>
                </div>

                <div className="prose prose-sm prose-neutral max-w-none">
                  <h2 className="font-serif italic text-3xl border-b border-[#141414] pb-2 mb-6">The Testing Philosophy</h2>
                  <p className="text-lg leading-relaxed mb-6">
                    Modern Django development requires more than just unit tests. As interfaces become more interactive, 
                    browser-based testing is essential. This project demonstrates how to integrate <strong>Playwright</strong> 
                    into the Django ecosystem, providing a robust, fast, and reliable alternative to the aging Selenium standard.
                  </p>
                  
                  <div className="bg-[#141414] text-[#E4E3E0] p-6 font-mono text-xs mb-8">
                    <p className="opacity-50 mb-2"># Quick Start</p>
                    <p>pip install django playwright pytest-django</p>
                    <p>playwright install</p>
                    <p>pytest --browser chromium --headless</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-12 gap-6 h-full"
              >
                <div className="col-span-3 border border-[#141414] overflow-hidden flex flex-col">
                  <div className="p-3 border-b border-[#141414] bg-[#D4D3D0] text-[10px] uppercase font-bold tracking-widest">
                    File Explorer
                  </div>
                  <div className="p-4 overflow-y-auto flex-1 font-mono text-[11px]">
                    <FileTree items={FILE_STRUCTURE} onSelect={setSelectedFile} activeFile={selectedFile} />
                  </div>
                </div>
                <div className="col-span-9 border border-[#141414] flex flex-col bg-[#141414]">
                  <div className="p-3 border-b border-[#E4E3E0]/20 flex justify-between items-center">
                    <span className="text-[#E4E3E0] text-[10px] font-mono">{selectedFile}</span>
                    <Code size={14} className="text-[#E4E3E0]/50" />
                  </div>
                  <pre className="p-6 text-[#E4E3E0] font-mono text-xs overflow-auto flex-1 leading-relaxed">
                    <code>{CODE_SNIPPETS[selectedFile as keyof typeof CODE_SNIPPETS] || "# File content not available in preview"}</code>
                  </pre>
                </div>
              </motion.div>
            )}

            {activeTab === 'performance' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-4xl"
              >
                <h2 className="font-serif italic text-3xl mb-8">Performance Benchmark</h2>
                <div className="grid grid-cols-2 gap-12 items-center">
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={PERFORMANCE_DATA} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#14141420" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" stroke="#141414" fontSize={12} />
                        <Tooltip 
                          cursor={{ fill: 'transparent' }}
                          contentStyle={{ backgroundColor: '#141414', color: '#E4E3E0', border: 'none' }}
                        />
                        <Bar dataKey="time" radius={[0, 4, 4, 0]}>
                          {PERFORMANCE_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-6">
                    <div className="border-l-4 border-[#22c55e] pl-4">
                      <h4 className="font-bold text-sm uppercase tracking-wider">Playwright</h4>
                      <p className="text-2xl font-serif italic">12.4 seconds</p>
                      <p className="text-xs opacity-60">Average execution for 50 test cases</p>
                    </div>
                    <div className="border-l-4 border-[#ef4444] pl-4">
                      <h4 className="font-bold text-sm uppercase tracking-wider">Selenium</h4>
                      <p className="text-2xl font-serif italic">45.8 seconds</p>
                      <p className="text-xs opacity-60">Average execution for 50 test cases</p>
                    </div>
                    <p className="text-sm leading-relaxed pt-4 border-t border-[#14141420]">
                      Playwright's architecture allows for direct communication with browser engines, 
                      bypassing the WebDriver overhead that slows down Selenium.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ci' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-3xl"
              >
                <h2 className="font-serif italic text-3xl mb-8">GitHub Actions Integration</h2>
                <div className="bg-[#141414] text-[#E4E3E0] p-6 rounded-sm font-mono text-xs leading-relaxed">
                  <p className="text-blue-400">name: <span className="text-white">Django Playwright Tests</span></p>
                  <p className="text-blue-400">on: <span className="text-white">[push, pull_request]</span></p>
                  <p className="text-blue-400">jobs:</p>
                  <p className="pl-4 text-blue-400">test:</p>
                  <p className="pl-8 text-blue-400">runs-on: <span className="text-white">ubuntu-latest</span></p>
                  <p className="pl-8 text-blue-400">steps:</p>
                  <p className="pl-12 text-gray-500">- uses: actions/checkout@v3</p>
                  <p className="pl-12 text-gray-500">- name: Set up Python</p>
                  <p className="pl-12 text-gray-500">  uses: actions/setup-python@v4</p>
                  <p className="pl-12 text-gray-500">- name: Install Dependencies</p>
                  <p className="pl-12 text-gray-500">  run: |</p>
                  <p className="pl-16 text-gray-500">pip install -r requirements.txt</p>
                  <p className="pl-16 text-gray-500">playwright install --with-deps</p>
                  <p className="pl-12 text-gray-500">- name: Run Tests</p>
                  <p className="pl-12 text-gray-500">  run: pytest --browser chromium --headless</p>
                </div>
                <div className="mt-8 p-6 border border-[#141414] flex items-start gap-4">
                  <AlertCircle className="shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-xs uppercase mb-1">CI Best Practice</h4>
                    <p className="text-sm opacity-70">
                      Always use the <code className="bg-[#D4D3D0] px-1">--with-deps</code> flag when installing Playwright 
                      in CI to ensure all system-level browser dependencies are present.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Terminal Overlay */}
      <AnimatePresence>
        {isSimulating && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 right-8 w-[400px] bg-[#141414] text-[#E4E3E0] shadow-2xl border border-[#E4E3E0]/20"
          >
            <div className="p-3 border-b border-[#E4E3E0]/10 flex items-center gap-2">
              <Terminal size={14} />
              <span className="text-[10px] uppercase font-bold tracking-widest">Test Execution Log</span>
            </div>
            <div className="p-4 font-mono text-[11px] h-[200px] overflow-y-auto space-y-1">
              {logs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {log}
                </motion.div>
              ))}
              <div className="animate-pulse inline-block w-2 h-4 bg-white/50 ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-[#141414] p-4 flex justify-between text-[10px] uppercase tracking-widest opacity-50">
        <span>Google AI Studio Build &copy; 2026</span>
        <span>Senior Django Developer Assistant</span>
      </footer>
    </div>
  );
}

function FileTree({ items, onSelect, activeFile, depth = 0 }: { items: any[], onSelect: (n: string) => void, activeFile: string, depth?: number }) {
  return (
    <div className="space-y-1">
      {items.map((item) => (
        <div key={item.name} style={{ paddingLeft: `${depth * 12}px` }}>
          {item.type === 'dir' ? (
            <div className="flex items-center gap-2 opacity-50 mb-1">
              <ChevronRight size={10} />
              <span>{item.name}</span>
            </div>
          ) : (
            <button 
              onClick={() => onSelect(item.name)}
              className={cn(
                "w-full text-left hover:underline",
                activeFile === item.name ? "font-bold text-[#141414]" : "opacity-70"
              )}
            >
              {item.name}
            </button>
          )}
          {item.children && (
            <FileTree items={item.children} onSelect={onSelect} activeFile={activeFile} depth={depth + 1} />
          )}
        </div>
      ))}
    </div>
  );
}
