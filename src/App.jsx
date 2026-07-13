import { useEffect, useState, useRef } from 'react'
import {
  ArrowLeft, BookOpen, Boxes, Check, ChevronDown, ChevronRight, CirclePlay, Cloud, Code2,
  Container, Cpu, Database, Download, GitBranch, Home, Menu, Moon, Network, Play, Rocket,
  Search, Settings2, Sigma, Sun, Table2, Type, Video, Workflow, X
} from 'lucide-react'
import { phases, sourceNotes, topics } from './curriculum'
import { isSupabaseConfigured, supabase } from './supabase'

const topicIcons = {
  engineering: Code2, math: Sigma, os: Cpu, networking: Network, dbms: Database,
  'sql-postgres': Table2, aws: Cloud, docker: Container, kubernetes: Boxes,
  'system-design': Workflow, dsa: GitBranch, 'interview-project': Rocket,
}

const defaultProgress = () => {
  try { return JSON.parse(localStorage.getItem('forgepath-progress')) || {} } catch { return {} }
}

function getVideo(url) {
  const clean = url.trim()
  if (!clean) return null
  try {
    const parsed = new URL(clean)
    const host = parsed.hostname.replace('www.', '')
    if (host === 'youtu.be') return { type: 'youtube', id: parsed.pathname.slice(1) }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const id = parsed.searchParams.get('v') || parsed.pathname.split('/').filter(Boolean).pop()
      if (id) return { type: 'youtube', id }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname + parsed.search)) return { type: 'file', url: clean }
    return { type: 'embed', url: clean }
  } catch { return null }
}

function App() {
  const [view, setView] = useState('home')
  const [activeTopicId, setActiveTopicId] = useState(null)
  const [activeTab, setActiveTab] = useState('learn')
  const [progress, setProgress] = useState(defaultProgress)
  const [syncStatus, setSyncStatus] = useState(isSupabaseConfigured ? 'connecting' : 'local')
  const [theme, setTheme] = useState(() => localStorage.getItem('forgepath-theme') || 'dark')
  const [zoom, setZoom] = useState(() => Number(localStorage.getItem('forgepath-zoom')) || 1)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const userIdRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.setProperty('--text-scale', String(zoom))
    localStorage.setItem('forgepath-theme', theme)
    localStorage.setItem('forgepath-zoom', String(zoom))
  }, [theme, zoom])

  const writeLocalProgress = (next, updatedAt = new Date().toISOString()) => {
    localStorage.setItem('forgepath-progress', JSON.stringify(next))
    localStorage.setItem('forgepath-progress-updated-at', updatedAt)
  }

  const syncProgress = async (next) => {
    if (!supabase || !userIdRef.current) return
    setSyncStatus('syncing')
    const { error } = await supabase.from('user_progress').upsert({
      user_id: userIdRef.current,
      lessons: next,
      updated_at: new Date().toISOString(),
    })
    setSyncStatus(error ? 'offline' : 'synced')
  }

  const updateProgress = (next) => {
    setProgress(next)
    writeLocalProgress(next)
    syncProgress(next).catch(() => setSyncStatus('offline'))
  }

  useEffect(() => {
    if (!supabase) return undefined
    let active = true

    const connectProgress = async () => {
      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) throw sessionError
        let session = sessionData.session

        if (!session) {
          const { data, error } = await supabase.auth.signInAnonymously()
          if (error) throw error
          session = data.session
        }

        if (!session) throw new Error('No Supabase session')
        userIdRef.current = session.user.id

        const { data: remote, error } = await supabase
          .from('user_progress')
          .select('lessons, updated_at')
          .eq('user_id', session.user.id)
          .maybeSingle()
        if (error) throw error

        const local = defaultProgress()
        const localUpdatedAt = Date.parse(localStorage.getItem('forgepath-progress-updated-at') || '') || 0
        const remoteUpdatedAt = Date.parse(remote?.updated_at || '') || 0

        if (remote && remoteUpdatedAt > localUpdatedAt) {
          if (!active) return
          const restored = remote.lessons || {}
          setProgress(restored)
          writeLocalProgress(restored, remote.updated_at)
          setSyncStatus('synced')
          return
        }

        await syncProgress(local)
      } catch {
        if (active) setSyncStatus('offline')
      }
    }

    connectProgress()
    return () => { active = false }
  }, [])

  useEffect(() => {
    const listen = (event) => { event.preventDefault(); setDeferredPrompt(event) }
    window.addEventListener('beforeinstallprompt', listen)
    return () => window.removeEventListener('beforeinstallprompt', listen)
  }, [])

  const totalLessons = topics.reduce((count, topic) => count + topic.lessons.length, 0)
  const completedCount = Object.values(progress).filter(Boolean).length
  const activeTopic = topics.find((topic) => topic.id === activeTopicId)
  const openTopic = (id) => { setActiveTopicId(id); setActiveTab('learn'); setView('topic'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const switchView = (next) => { setView(next); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const lessonKey = (topicId, index) => `${topicId}:${index}`
  const topicProgress = (topic) => topic.lessons.filter((_, index) => progress[lessonKey(topic.id, index)]).length
  const toggleLesson = (topicId, index) => {
    const key = lessonKey(topicId, index)
    updateProgress({ ...progress, [key]: !progress[key] })
  }
  const nextTopic = topics.find((topic) => topicProgress(topic) < topic.lessons.length) || topics[0]

  const install = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => switchView('home')} aria-label="ForgePath home">
          <span className="brand-mark">F</span><span>ForgePath</span>
        </button>
        <div className="top-actions">
          <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color mode">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Main navigation">
          <NavButton current={view} name="home" icon={Home} onClick={switchView}>Home</NavButton>
          <NavButton current={view} name="roadmap" icon={Workflow} onClick={switchView}>Roadmap</NavButton>
          <NavButton current={view} name="library" icon={BookOpen} onClick={switchView}>Library</NavButton>
          <NavButton current={view} name="settings" icon={Settings2} onClick={switchView}>Settings</NavButton>
        </nav>
      )}

      <main className="content">
        {view === 'home' && <HomeView nextTopic={nextTopic} totalLessons={totalLessons} completedCount={completedCount} topicProgress={topicProgress} openTopic={openTopic} onRoadmap={() => switchView('roadmap')} install={install} canInstall={Boolean(deferredPrompt)} />}
        {view === 'roadmap' && <RoadmapView topicProgress={topicProgress} openTopic={openTopic} />}
        {view === 'library' && <LibraryView search={search} setSearch={setSearch} topicProgress={topicProgress} openTopic={openTopic} />}
        {view === 'settings' && <SettingsView theme={theme} setTheme={setTheme} zoom={zoom} setZoom={setZoom} install={install} canInstall={Boolean(deferredPrompt)} syncStatus={syncStatus} />}
        {view === 'topic' && activeTopic && <TopicView topic={activeTopic} activeTab={activeTab} setActiveTab={setActiveTab} progress={progress} lessonKey={lessonKey} toggleLesson={toggleLesson} onBack={() => switchView('library')} />}
      </main>

      {view !== 'topic' && (
        <nav className="bottom-nav" aria-label="Main navigation">
          <NavButton current={view} name="home" icon={Home} onClick={switchView}>Home</NavButton>
          <NavButton current={view} name="roadmap" icon={Workflow} onClick={switchView}>Roadmap</NavButton>
          <NavButton current={view} name="library" icon={BookOpen} onClick={switchView}>Library</NavButton>
          <NavButton current={view} name="settings" icon={Settings2} onClick={switchView}>Settings</NavButton>
        </nav>
      )}
    </div>
  )
}

function NavButton({ current, name, icon: Icon, onClick, children }) {
  return <button type="button" className={`nav-button ${current === name ? 'active' : ''}`} onClick={() => onClick(name)}><Icon size={18} /><span>{children}</span></button>
}

function HomeView({ nextTopic, totalLessons, completedCount, topicProgress, openTopic, onRoadmap, install, canInstall }) {
  const percent = Math.round((completedCount / totalLessons) * 100)
  return <>
    <section className="hero">
      <p className="eyebrow">DBA → SOFTWARE ENGINEER</p>
      <h1>Build the systems instincts that big teams hire for.</h1>
      <p className="hero-copy">A focused 24-week path that compounds your data expertise into engineering fluency—without leaving the app.</p>
      <div className="hero-actions">
        <button type="button" className="primary-button" onClick={() => openTopic(nextTopic.id)}>Continue learning <ChevronRight size={18} /></button>
        <button type="button" className="text-button" onClick={onRoadmap}>See the plan</button>
      </div>
    </section>

    <section className="progress-card" aria-label="Overall learning progress">
      <div className="progress-header"><div><p className="section-label">YOUR PATH</p><h2>{completedCount} of {totalLessons} lessons complete</h2></div><strong>{percent}%</strong></div>
      <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
      <p className="muted">Each completed lesson is saved on this device.</p>
    </section>

    <section className="section-block">
      <div className="section-heading"><div><p className="section-label">UP NEXT</p><h2>{nextTopic.title}</h2></div><button type="button" className="subtle-button" onClick={() => openTopic(nextTopic.id)}>Open <ChevronRight size={16} /></button></div>
      <article className="next-card" onClick={() => openTopic(nextTopic.id)}>
        <TopicGlyph topic={nextTopic} />
        <div><p>{nextTopic.short}</p><div className="topic-meta"><ClockText value={nextTopic.time} /><span>{topicProgress(nextTopic)}/{nextTopic.lessons.length} lessons</span></div></div>
      </article>
    </section>

    <section className="section-block">
      <div className="section-heading"><div><p className="section-label">YOUR ADVANTAGE</p><h2>Start with real production context</h2></div></div>
      <div className="advantage-grid">
        <article><Database size={20} /><h3>Data judgment</h3><p>Use your database instincts to reason about durability, performance, and consistency.</p></article>
        <article><Workflow size={20} /><h3>Systems thinking</h3><p>Make the invisible boundaries between services, networks, and infrastructure legible.</p></article>
        <article><Code2 size={20} /><h3>Proof by building</h3><p>Convert every topic into a small, explainable engineering decision.</p></article>
      </div>
    </section>

    <InstallCard install={install} canInstall={canInstall} />
  </>
}

function RoadmapView({ topicProgress, openTopic }) {
  return <>
    <section className="page-intro"><p className="eyebrow">THE PLAN</p><h1>24 weeks, arranged to compound.</h1><p>Move from coding fluency to systems depth, then use projects and deliberate practice to prepare for interviews.</p></section>
    <div className="roadmap">
      {phases.map((phase, phaseIndex) => {
        const phaseTopics = topics.filter((topic) => topic.phase === phase.id)
        return <section className="phase" key={phase.id}>
          <div className="phase-marker"><span>{String(phaseIndex + 1).padStart(2, '0')}</span></div>
          <div className="phase-content">
            <p className="section-label">{phase.weeks}</p><h2>{phase.label}</h2><p className="muted">{phase.note}</p>
            <div className="phase-topics">
              {phaseTopics.map((topic) => <TopicListRow key={topic.id} topic={topic} progress={topicProgress(topic)} onClick={() => openTopic(topic.id)} />)}
            </div>
          </div>
        </section>
      })}
    </div>
    <section className="callout"><strong>Weekly rhythm</strong><p>Four focused sessions: two to learn and retrieve, one to build, one to explain or review. Protect one rest day.</p></section>
  </>
}

function LibraryView({ search, setSearch, topicProgress, openTopic }) {
  const normalized = search.trim().toLowerCase()
  const filtered = topics.filter((topic) => !normalized || [topic.title, topic.short, topic.concept, ...topic.lessons.flatMap((lesson) => [lesson.title, lesson.summary, ...lesson.bullets])].join(' ').toLowerCase().includes(normalized))
  return <>
    <section className="page-intro compact"><p className="eyebrow">LEARNING LIBRARY</p><h1>Everything in one place.</h1><p>Original lessons, mental models, practice questions, and an in-app player for each track.</p></section>
    <label className="search-box"><Search size={19} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search topics, concepts, or patterns" aria-label="Search learning library" /></label>
    <div className="topic-grid">
      {filtered.map((topic) => <TopicCard key={topic.id} topic={topic} completed={topicProgress(topic)} onClick={() => openTopic(topic.id)} />)}
    </div>
    {filtered.length === 0 && <div className="empty-state"><Search size={25} /><h2>No exact match yet</h2><p>Try “replication”, “hash”, “deployment”, or “timeout”.</p></div>}
  </>
}

function TopicView({ topic, activeTab, setActiveTab, progress, lessonKey, toggleLesson, onBack }) {
  const Icon = topicIcons[topic.id] || BookOpen
  return <>
    <button className="back-button" type="button" onClick={onBack}><ArrowLeft size={18} /> Library</button>
    <section className="topic-hero">
      <div className={`topic-icon ${topic.accent}`}><Icon size={27} /></div>
      <p className="eyebrow">{phases.find((phase) => phase.id === topic.phase)?.label} · {topic.time}</p>
      <h1>{topic.title}</h1><p>{topic.short}</p>
      <div className="bridge"><Database size={17} /><span><strong>Your DBA bridge:</strong> {topic.dbaBridge}</span></div>
    </section>
    <div className="tabs" role="tablist" aria-label={`${topic.title} sections`}>
      {['learn', 'visual', 'practice', 'watch'].map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'selected' : ''} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}
    </div>
    {activeTab === 'learn' && <LearnTab topic={topic} progress={progress} lessonKey={lessonKey} toggleLesson={toggleLesson} />}
    {activeTab === 'visual' && <VisualTab topic={topic} />}
    {activeTab === 'practice' && <PracticeTab topic={topic} />}
    {activeTab === 'watch' && <WatchTab topic={topic} />}
  </>
}

function LearnTab({ topic, progress, lessonKey, toggleLesson }) {
  const [open, setOpen] = useState(0)
  return <section className="lesson-stack">
    <div className="mental-model"><p className="section-label">MENTAL MODEL</p><p>{topic.concept}</p></div>
    {topic.lessons.map((lesson, index) => {
      const completed = Boolean(progress[lessonKey(topic.id, index)])
      const expanded = open === index
      return <article className={`lesson-card ${expanded ? 'expanded' : ''}`} key={lesson.title}>
        <button className="lesson-toggle" type="button" onClick={() => setOpen(expanded ? -1 : index)} aria-expanded={expanded}>
          <span className={`lesson-number ${completed ? 'done' : ''}`}>{completed ? <Check size={15} /> : String(index + 1).padStart(2, '0')}</span>
          <span><small>LESSON {index + 1}</small><strong>{lesson.title}</strong></span><ChevronDown size={18} className={expanded ? 'rotate' : ''} />
        </button>
        {expanded && <div className="lesson-body"><p>{lesson.summary}</p><ul>{lesson.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><pre><code>{lesson.code}</code></pre><button type="button" className={`complete-button ${completed ? 'complete' : ''}`} onClick={() => toggleLesson(topic.id, index)}>{completed ? <><Check size={17} /> Completed</> : <><Check size={17} /> Mark complete</>}</button></div>}
      </article>
    })}
  </section>
}

function VisualTab({ topic }) {
  return <section className="visual-tab">
    <div className="visual-heading"><p className="section-label">INTERACTIVE MENTAL MAP</p><h2>Follow the flow</h2><p className="muted">Tap a stage to connect the concept to a real system boundary.</p></div>
    <FlowMap topic={topic} />
    <article className="visual-note"><p className="section-label">WHY THIS MATTERS</p><p>{topic.concept}</p></article>
    <div className="practice-prompt"><strong>Say it out loud</strong><p>Explain this flow using one example from a database-backed service you have operated or designed.</p></div>
  </section>
}

function FlowMap({ topic }) {
  const [selected, setSelected] = useState(0)
  return <div className="flow-map" role="group" aria-label={`${topic.title} concept flow`}>
    <div className="flow-line"><span /></div>
    {topic.visual.map((node, index) => <button type="button" className={`flow-node ${selected === index ? 'active' : ''}`} onClick={() => setSelected(index)} key={node} aria-pressed={selected === index}><span>{index + 1}</span><strong>{node}</strong></button>)}
    <p className="flow-detail"><span>Stage {selected + 1}</span>{topic.visual[selected]} is a decision point: state its inputs, output, failure mode, and how you would observe it.</p>
  </div>
}

function PracticeTab({ topic }) {
  const [selected, setSelected] = useState(null)
  const [checked, setChecked] = useState(false)
  const correct = selected === topic.quiz.answer
  return <section className="practice-tab">
    <div className="practice-intro"><p className="section-label">ACTIVE RECALL</p><h2>Check the model, not the memory.</h2><p>Choose an answer, then articulate why the alternatives fail in a real production scenario.</p></div>
    <article className="quiz-card"><h3>{topic.quiz.prompt}</h3><div className="answers">{topic.quiz.choices.map((choice, index) => <button type="button" key={choice} className={`${selected === index ? 'chosen' : ''} ${checked && index === topic.quiz.answer ? 'correct' : ''} ${checked && selected === index && index !== topic.quiz.answer ? 'incorrect' : ''}`} onClick={() => { setSelected(index); setChecked(false) }}><span>{String.fromCharCode(65 + index)}</span>{choice}</button>)}</div><button type="button" className="primary-button" disabled={selected === null} onClick={() => setChecked(true)}>Check answer</button>{checked && <div className={`quiz-result ${correct ? 'pass' : 'retry'}`}><strong>{correct ? 'Exactly.' : 'Almost—reset the mental model.'}</strong><p>{topic.quiz.why}</p></div>}</article>
    <article className="interview-card"><CirclePlay size={21} /><div><strong>Interview rep</strong><p>Give a two-minute answer: define the concept, show the trade-off, and describe one failure or measurement.</p></div></article>
  </section>
}

function WatchTab({ topic }) {
  const [input, setInput] = useState('')
  const [video, setVideo] = useState({ type: 'youtube', id: topic.video.id })
  const [error, setError] = useState('')
  const load = () => { const next = getVideo(input); if (!next) { setError('Paste a complete public YouTube, Vimeo/embed, or direct video URL.'); return } setVideo(next); setError('') }
  return <section className="watch-tab">
    <div className="watch-heading"><p className="section-label">IN-APP VIDEO</p><h2>{topic.video.title}</h2><p>Starter video by {topic.video.author}. Playback stays inside ForgePath when the provider allows embedding.</p></div>
    <div className="player-shell">
      {video.type === 'youtube' && <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`} title="Embedded learning video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />}
      {video.type === 'file' && <video controls playsInline src={video.url}>Your browser cannot play this video.</video>}
      {video.type === 'embed' && <iframe src={video.url} title="Embedded learning video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />}
    </div>
    <div className="video-loader"><label htmlFor="video-url">Play another public video here</label><div><input id="video-url" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Paste a YouTube or direct video URL" /><button type="button" onClick={load} aria-label="Load video"><Play size={17} /></button></div>{error && <p className="input-error">{error}</p>}</div>
    <div className="watch-note"><Video size={18} /><p>Tip: use the player for a focused watch, then return to <strong>Practice</strong> and explain the lesson from memory.</p></div>
  </section>
}

function SettingsView({ theme, setTheme, zoom, setZoom, install, canInstall, syncStatus }) {
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const zooms = [0.9, 1, 1.12, 1.25]
  return <>
    <section className="page-intro compact"><p className="eyebrow">PREFERENCES</p><h1>Make it easy to keep learning.</h1><p>Your choices and lesson progress remain on this device.</p></section>
    <section className="settings-stack">
      <article className="setting-row"><div><Sun size={19} /><span><strong>Color mode</strong><small>{theme === 'dark' ? 'Dark, low-glare reading' : 'Light, high-contrast reading'}</small></span></div><button type="button" className="toggle" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><span /></button></article>
      <article className="setting-row zoom-setting"><div><Type size={19} /><span><strong>Text size</strong><small>Adjust lesson text without changing layout</small></span></div><div className="zoom-controls" aria-label="Text size">{zooms.map((size) => <button type="button" className={zoom === size ? 'active' : ''} onClick={() => setZoom(size)} key={size}>{Math.round(size * 100)}%</button>)}</div></article>
      <article className="setting-row"><div><Cloud size={19} /><span><strong>Progress sync</strong><small>{syncStatus === 'synced' ? 'Cloud progress is up to date' : syncStatus === 'syncing' || syncStatus === 'connecting' ? 'Connecting your learning progress' : syncStatus === 'offline' ? 'Saved on this device; cloud sync will retry' : 'Local-only until Supabase is configured'}</small></span></div><span className={`sync-badge ${syncStatus}`}>{syncStatus === 'synced' ? 'Synced' : syncStatus === 'offline' ? 'Offline' : syncStatus === 'local' ? 'Local' : 'Syncing'}</span></article>
      <InstallCard install={install} canInstall={canInstall} compact />
      <article className="sources-card"><button type="button" onClick={() => setSourcesOpen(!sourcesOpen)} aria-expanded={sourcesOpen}><span><BookOpen size={19} /><strong>Sources & learning quality</strong></span><ChevronDown className={sourcesOpen ? 'rotate' : ''} size={18} /></button>{sourcesOpen && <div>{sourceNotes.map((note) => <p key={note}>{note}</p>)}</div>}</article>
    </section>
  </>
}

function InstallCard({ install, canInstall, compact = false }) {
  return <section className={`install-card ${compact ? 'compact' : ''}`}><div className="install-icon"><Download size={20} /></div><div><p className="section-label">INSTALL ON IPHONE</p><h2>{canInstall ? 'Add ForgePath to your device' : 'Install without the App Store'}</h2><p>{canInstall ? 'Use your browser’s install prompt for a full-screen app.' : 'In Safari, tap Share → Add to Home Screen. It will open as a full-screen app.'}</p></div>{canInstall && <button type="button" className="subtle-button" onClick={install}>Install</button>}</section>
}

function TopicCard({ topic, completed, onClick }) {
  return <button type="button" className="topic-card" onClick={onClick}><div className="topic-card-head"><TopicGlyph topic={topic} /><ChevronRight size={18} /></div><h2>{topic.title}</h2><p>{topic.short}</p><div className="topic-card-footer"><span>{topic.time}</span><span className={completed === topic.lessons.length ? 'finished' : ''}>{completed}/{topic.lessons.length} complete</span></div></button>
}

function TopicListRow({ topic, progress, onClick }) {
  return <button type="button" className="topic-list-row" onClick={onClick}><TopicGlyph topic={topic} /><span><strong>{topic.title}</strong><small>{topic.short}</small></span><em>{progress}/{topic.lessons.length}</em><ChevronRight size={17} /></button>
}

function TopicGlyph({ topic }) { const Icon = topicIcons[topic.id] || BookOpen; return <span className={`topic-icon ${topic.accent}`}><Icon size={20} /></span> }
function ClockText({ value }) { return <span>{value}</span> }

export default App
