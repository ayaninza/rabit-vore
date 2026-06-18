import React, { useState, useEffect, useRef } from 'react';
import { TOPICS } from './data/topics';
import type { Topic } from './data/topics';
import { TopicCard } from './components/TopicCard';
import { SubmitModal } from './components/SubmitModal';
import { CommentsSection } from './components/CommentsSection';

export const App: React.FC = () => {
  // Navigation & State
  const [screen, setScreen] = useState<'home' | 'explore' | 'topic'>('home');
  const [path, setPath] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [exploreCat, setExploreCat] = useState('All');
  const [exploreSort, setExploreSort] = useState<'trending' | 'newest' | 'deepest' | 'saved'>('trending');
  
  // Modals & Storage Data
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [customTopics, setCustomTopics] = useState<Topic[]>([]);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  
  const mainScrollRef = useRef<HTMLDivElement>(null);

  // Combine standard topics with user submitted ones
  const allTopics = [...TOPICS, ...customTopics];

  // Load localStorage data on mount
  useEffect(() => {
    const storedSaved = localStorage.getItem('elfaria_saved');
    if (storedSaved) {
      setSaved(JSON.parse(storedSaved));
    }

    const storedCustom = localStorage.getItem('elfaria_submitted_topics');
    if (storedCustom) {
      setCustomTopics(JSON.parse(storedCustom));
    }
  }, []);

  const saveToLocalStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // State actions
  const toggleSave = (id: string) => {
    const newSaved = { ...saved, [id]: !saved[id] };
    setSaved(newSaved);
    saveToLocalStorage('elfaria_saved', newSaved);
  };

  const handleAddTopic = (newTopic: Topic) => {
    const updated = [newTopic, ...customTopics];
    setCustomTopics(updated);
    saveToLocalStorage('elfaria_submitted_topics', updated);
    // Navigate immediately to the newly submitted topic
    setPath([newTopic.id]);
    setScreen('topic');
  };

  const goHome = () => {
    setScreen('home');
    scrollToTop();
  };

  const goExplore = (cat = 'All') => {
    setExploreCat(cat);
    setScreen('explore');
    scrollToTop();
  };

  const openDeeper = (id: string) => {
    // If the topic is already in the path, slice path to that point. Otherwise, append.
    setPath((prev) => {
      const idx = prev.indexOf(id);
      if (idx !== -1) {
        return prev.slice(0, idx + 1);
      }
      return [...prev, id];
    });
    setScreen('topic');
    scrollToTop();
  };

  const truncPath = (idx: number) => {
    setPath((prev) => prev.slice(0, idx + 1));
    setScreen('topic');
    scrollToTop();
  };

  const randomTopic = () => {
    const currentId = path[path.length - 1];
    const pool = allTopics.filter((t) => t.id !== currentId);
    if (pool.length > 0) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openDeeper(pick.id);
    }
  };

  const scrollToTop = () => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  };

  // Find Current Topic
  const getCurrentTopic = (): Topic => {
    const currentId = path[path.length - 1];
    return allTopics.find((t) => t.id === currentId) || allTopics[0];
  };

  const formatNumber = (num: number) => {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num.toString();
  };

  // Rendering Helpers for Article Body
  const renderBodyPart = (part: any, idx: number) => {
    if (typeof part === 'string') {
      return part;
    }
    // Cross-link rendering
    return (
      <span
        key={idx}
        onClick={() => openDeeper(part.to)}
        style={{
          color: 'var(--accent-gold)',
          cursor: 'pointer',
          borderBottom: '1px solid var(--border-medium)',
          transition: 'var(--transition-smooth)',
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-gold)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
      >
        {part.t}
      </span>
    );
  };

  const renderBodyParts = (parts: any) => {
    if (Array.isArray(parts)) {
      return parts.map((p, i) => renderBodyPart(p, i));
    }
    return renderBodyPart(parts, 0);
  };

  const renderArticleBody = (topic: Topic) => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {topic.body.map((block, i) => {
          if (block.t === 'lead') {
            return (
              <p
                key={i}
                style={{
                  margin: '0 0 4px',
                  fontSize: '17px',
                  lineHeight: '1.65',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  letterSpacing: '0.01em',
                }}
              >
                {renderBodyParts(block.x)}
              </p>
            );
          }
          if (block.t === 'p') {
            return (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: '15px',
                  lineHeight: '1.75',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 400,
                }}
              >
                {renderBodyParts(block.x)}
              </p>
            );
          }
          if (block.t === 'h') {
            return (
              <h2
                key={i}
                style={{
                  margin: '20px 0 2px',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 600,
                  fontSize: '24px',
                  color: 'var(--text-primary)',
                  letterSpacing: '0.01em',
                }}
              >
                {block.x}
              </h2>
            );
          }
          if (block.t === 'quote') {
            return (
              <blockquote
                key={i}
                style={{
                  margin: '12px 0',
                  padding: '6px 0 6px 18px',
                  borderLeft: '2px solid var(--border-bright)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '19px',
                    lineHeight: '1.45',
                    color: 'var(--text-primary)',
                  }}
                >
                  “{block.x.split('\n').map((line, lIdx) => (
                    <div key={lIdx}>{line}</div>
                  ))}”
                </div>
                {block.cite && (
                  <div
                    style={{
                      marginTop: '6px',
                      fontSize: '11px',
                      color: 'var(--text-muted)',
                      letterSpacing: '0.05em',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    — {block.cite}
                  </div>
                )}
              </blockquote>
            );
          }
          if (block.t === 'list') {
            return (
              <ul key={i} style={{ margin: '6px 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {block.items.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span style={{ color: 'var(--border-bright)', flexShrink: 0, fontSize: '11px', alignSelf: 'center' }}>◇</span>
                    <span>{renderBodyParts(item)}</span>
                  </li>
                ))}
              </ul>
            );
          }
          if (block.t === 'fig') {
            return (
              <figure key={i} style={{ margin: '14px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div
                  style={{
                    height: block.h || 200,
                    borderRadius: '8px',
                    border: '1px solid var(--border-dim)',
                    background: 'repeating-linear-gradient(135deg, #100f0c, #100f0c 10px, #161410 10px, #161410 20px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    padding: '20px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    [ {block.cap} ]
                  </span>
                </div>
                {block.label && (
                  <figcaption style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center' }}>
                    {block.label}
                  </figcaption>
                )}
              </figure>
            );
          }
          return null;
        })}
      </div>
    );
  };

  // Filter Categories & Sidebar metrics
  const categoryNames = [
    'Internet Mysteries',
    'Lost Media',
    'Hidden Websites',
    'History',
    'Space',
    'Psychology',
    'Technology',
    'Anime Lore',
    'Strange Places',
    'Unsolved Cases'
  ];

  const getCategoryCount = (cat: string) => {
    return allTopics.filter((t) => t.category === cat).length;
  };

  // Traversal Path properties
  const pathDepth = path.length;
  const pathHint =
    screen === 'topic' && path.length > 0
      ? 'Trail: ' + path.map((id) => allTopics.find((t) => t.id === id)?.title).filter(Boolean).join(' → ')
      : 'Open a thread to begin your descent.';

  // Home Screen lists
  const trendingTopics = [...allTopics].sort((a, b) => b.views - a.views).slice(0, 6);
  const deepestTopics = [...allTopics].sort((a, b) => b.depthScore - a.depthScore).slice(0, 4);
  const recentTopics = [...allTopics].reverse().slice(0, 4);

  // Search trigger to navigate to explore
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (screen !== 'explore') {
      setScreen('explore');
    }
  };

  // Explore processing
  let filteredExplore = allTopics.filter((t) => exploreCat === 'All' || t.category === exploreCat);
  const q = search.trim().toLowerCase();
  if (q) {
    filteredExplore = filteredExplore.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.body.find((b) => b.t === 'lead')?.x as string || '').toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }

  // Explore Sorting
  const sortFns = {
    trending: (a: Topic, b: Topic) => b.views - a.views,
    newest: (a: Topic, b: Topic) => b.createdAt - a.createdAt,
    deepest: (a: Topic, b: Topic) => b.depthScore - a.depthScore,
    saved: (a: Topic, b: Topic) => {
      const aSaved = saved[a.id] ? 1 : 0;
      const bSaved = saved[b.id] ? 1 : 0;
      return bSaved - aSaved || b.views - a.views;
    }
  };
  filteredExplore.sort(sortFns[exploreSort]);

  // Topic View specific data
  const currentTopic = getCurrentTopic();
  const isSaved = !!saved[currentTopic.id];

  const breadcrumbs = [
    { label: 'Home', onClick: goHome, cursor: 'pointer', sep: '›' },
    { label: currentTopic.category, onClick: () => goExplore(currentTopic.category), cursor: 'pointer', sep: '›' }
  ];

  const relatedTopicsList = currentTopic.relatedTopics
    .map((rid) => allTopics.find((t) => t.id === rid))
    .filter((t): t is Topic => !!t);

  const deeperTopics = relatedTopicsList.slice(0, 3);
  const sideRelatedTopics = relatedTopicsList.slice(0, 5);

  const similarTopicsPool =
    relatedTopicsList.length >= 4
      ? relatedTopicsList
      : [...relatedTopicsList, ...allTopics.filter((t) => t.category === currentTopic.category && t.id !== currentTopic.id)];
  
  const similarTopics = Array.from(new Set(similarTopicsPool))
    .filter((t) => t.id !== currentTopic.id)
    .slice(0, 4);

  return (
    <div className="app-wrapper">
      {/* Background Graphic Grid */}
      <div className="noise-overlay" />

      {/* NAVBAR */}
      <header className="navbar">
        <div onClick={goHome} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flexShrink: 0 }}>
          <span
            style={{
              display: 'inline-block',
              width: '10px',
              height: '10px',
              background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))',
              transform: 'rotate(45deg)',
              boxShadow: '0 0 0 1px var(--border-bright)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: '23px',
              letterSpacing: '0.26em',
              color: 'var(--text-primary)',
              paddingRight: '0.1em',
            }}
          >
            ELFARIA
          </span>
        </div>

        {/* Search bar */}
        <div className="search-container">
          <span className="search-icon">⌕</span>
          <input
            value={search}
            onChange={handleSearchChange}
            placeholder="Search the archive — topics, tags, mysteries…"
            className="search-input"
          />
        </div>

        <nav className="nav-links">
          <span onClick={() => goExplore('All')} className="nav-link">
            Explore
          </span>
          <span onClick={() => goExplore('All')} className="nav-link">
            Categories
          </span>
          <span onClick={() => setIsSubmitOpen(true)} className="nav-link">
            Submit
          </span>
          <div className="nav-divider" />
          <div className="user-profile">
            <div className="user-avatar">V</div>
            <span className="user-name">vagabond</span>
          </div>
        </nav>
      </header>

      {/* MAIN CONTAINER */}
      <div className="main-container">
        {/* SIDEBAR */}
        <aside className="sidebar elf-scroll">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="sidebar-title">Discover</div>
            <div className="sidebar-menu">
              <div onClick={goHome} className={`sidebar-item ${screen === 'home' ? 'active' : ''}`}>
                <span className="sidebar-item-icon">⌂</span>
                <span className="sidebar-item-label">Home</span>
              </div>
              <div onClick={() => goExplore('All')} className={`sidebar-item ${screen === 'explore' ? 'active' : ''}`}>
                <span className="sidebar-item-icon">❖</span>
                <span className="sidebar-item-label">Explore</span>
              </div>
              <div onClick={randomTopic} className="sidebar-item">
                <span className="sidebar-item-icon">↯</span>
                <span className="sidebar-item-label">Random</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="sidebar-title">Categories</div>
            <div className="sidebar-category-list">
              {categoryNames.map((cat) => (
                <div key={cat} onClick={() => goExplore(cat)} className="sidebar-category">
                  <span className="sidebar-category-name">{cat}</span>
                  <span className="sidebar-category-count">{getCategoryCount(cat)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Descent Path depth indicator */}
          <div className="path-panel">
            <div className="path-panel-title">Your Descent</div>
            <div className="path-depth-container">
              <span className="path-depth-value">{pathDepth}</span>
              <span className="path-depth-label">{pathDepth === 1 ? 'level deep' : 'levels deep'}</span>
            </div>
            <div className="path-description">{pathHint}</div>
          </div>
        </aside>

        {/* CONTENT VIEW PANE */}
        <main ref={mainScrollRef} className="content-pane elf-scroll">
          {/* ===================== HOME SCREEN ===================== */}
          {screen === 'home' && (
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '26px 36px 90px' }} className="animate-fade-in">
              {/* Discovery Feature Card */}
              <div
                style={{
                  padding: '34px',
                  background: 'linear-gradient(155deg, #161410 0%, #0c0b09 70%)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '12px',
                  position: 'relative',
                  overflow: 'hidden',
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    right: '-40px',
                    top: '-40px',
                    width: '220px',
                    height: '220px',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '50%',
                    opacity: 0.25,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '10px',
                    width: '140px',
                    height: '140px',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '50%',
                    opacity: 0.15,
                  }}
                />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-gold)',
                      marginBottom: '14px',
                    }}
                  >
                    The Elfaria Archive · {allTopics.length} entries indexed
                  </div>
                  <h1
                    style={{
                      margin: '0 0 10px',
                      fontFamily: 'var(--font-serif)',
                      fontWeight: 600,
                      fontSize: '44px',
                      lineHeight: 1.05,
                      color: 'var(--text-primary)',
                      maxWidth: '640px',
                    }}
                  >
                    Pick a thread. Follow it down.
                  </h1>
                  <p
                    style={{
                      margin: '0 0 24px',
                      fontSize: '14px',
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                      maxWidth: '580px',
                    }}
                  >
                    Interconnected rabbit holes across internet mysteries, lost history, deep space, psychology, and the stranger corners of the record. Every entry leads to another.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button onClick={() => goExplore('All')} className="btn-primary">
                      Browse Archive
                    </button>
                    <button onClick={randomTopic} className="btn-gold">
                      ↯ Random Discovery
                    </button>
                  </div>
                </div>
              </div>

              {/* Traversal History Banner */}
              {path.length > 0 && (
                <div
                  onClick={() => setScreen('topic')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '14px 18px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-dim)',
                    borderLeft: '3px solid var(--accent-gold)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    marginBottom: '26px',
                    transition: 'var(--transition-smooth)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-bright)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-dim)'}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      background: 'var(--bg-accent-dim)',
                      border: '1px solid var(--border-medium)',
                      borderRadius: '6px',
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '20px',
                        fontWeight: 600,
                        color: 'var(--accent-gold)',
                        lineHeight: 1,
                      }}
                    >
                      {path.length}
                    </span>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: '9.5px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        marginBottom: '3px',
                      }}
                    >
                      Continue your descent
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '18px',
                        color: 'var(--text-primary)',
                        lineHeight: 1.1,
                      }}
                    >
                      {getCurrentTopic().title}
                    </div>
                    <div
                      style={{
                        fontSize: '11px',
                        color: 'var(--text-muted)',
                        marginTop: '3px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {path.map((id) => allTopics.find((t) => t.id === id)?.title).join(' → ')}
                    </div>
                  </div>
                  <span style={{ color: 'var(--accent-gold)', fontSize: '13px', fontWeight: 600, flexShrink: 0 }}>
                    Resume →
                  </span>
                </div>
              )}

              {/* Trending Grid */}
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '30px 0 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      background: 'var(--accent-gold)',
                      transform: 'rotate(45deg)',
                      display: 'inline-block',
                    }}
                  />
                  <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '26px', color: 'var(--text-primary)' }}>
                    Trending rabbit holes
                  </h2>
                </div>
                <span
                  onClick={() => goExplore('All')}
                  style={{ fontSize: '12px', color: 'var(--text-muted)', cursor: 'pointer', transition: 'var(--transition-smooth)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-gold)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  View all →
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                {trendingTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} onOpen={openDeeper} />
                ))}
              </div>

              {/* Deepest and Recent Split Columns */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '36px' }}>
                {/* Deepest */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        background: 'var(--accent-gold)',
                        transform: 'rotate(45deg)',
                        display: 'inline-block',
                      }}
                    />
                    <h2
                      style={{ margin: 0, fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '22px', color: 'var(--text-primary)' }}
                    >
                      Deepest holes
                    </h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {deepestTopics.map((topic) => (
                      <div
                        key={topic.id}
                        onClick={() => openDeeper(topic.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px',
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-dim)',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'var(--transition-smooth)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-bright)';
                          e.currentTarget.style.background = 'var(--bg-card-hover)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-dim)';
                          e.currentTarget.style.background = 'var(--bg-card)';
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '36px',
                            height: '36px',
                            borderRadius: '6px',
                            background: 'var(--bg-accent-dim)',
                            border: '1px solid var(--border-medium)',
                            flexShrink: 0,
                          }}
                        >
                          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: 'var(--accent-gold)' }}>
                            {topic.depthScore}
                          </span>
                        </div>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: '17px',
                              color: 'var(--text-primary)',
                              lineHeight: 1.15,
                            }}
                          >
                            {topic.title}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                            {topic.category} · {formatNumber(topic.views)} reads
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        background: 'var(--text-muted)',
                        transform: 'rotate(45deg)',
                        display: 'inline-block',
                      }}
                    />
                    <h2
                      style={{ margin: 0, fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '22px', color: 'var(--text-primary)' }}
                    >
                      Recently added
                    </h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {recentTopics.map((topic) => (
                      <div
                        key={topic.id}
                        onClick={() => openDeeper(topic.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px',
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-dim)',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'var(--transition-smooth)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-bright)';
                          e.currentTarget.style.background = 'var(--bg-card-hover)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-dim)';
                          e.currentTarget.style.background = 'var(--bg-card)';
                        }}
                      >
                        <span style={{ fontSize: '11px', color: 'var(--border-bright)', flexShrink: 0 }}>◇</span>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: '17px',
                              color: 'var(--text-primary)',
                              lineHeight: 1.15,
                            }}
                          >
                            {topic.title}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                            {topic.category} · {topic.readTime} min read
                          </div>
                        </div>
                        <span style={{ fontSize: '10px', color: 'var(--accent-gold)', textTransform: 'uppercase', fontWeight: 600 }}>
                          new
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid Categories */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '36px 0 16px' }}>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    background: 'var(--accent-gold)',
                    transform: 'rotate(45deg)',
                    display: 'inline-block',
                  }}
                />
                <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '26px', color: 'var(--text-primary)' }}>
                  Browse by category
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '12px' }}>
                {categoryNames.map((cat) => {
                  const items = allTopics.filter((t) => t.category === cat);
                  return (
                    <div
                      key={cat}
                      onClick={() => goExplore(cat)}
                      style={{
                        padding: '16px',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-dim)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        minHeight: '124px',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'var(--transition-smooth)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-bright)';
                        e.currentTarget.style.background = 'var(--bg-card-hover)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-dim)';
                        e.currentTarget.style.background = 'var(--bg-card)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--text-primary)', fontWeight: 600 }}>
                          {cat}
                        </span>
                        <span
                          style={{
                            fontSize: '10.5px',
                            color: 'var(--text-secondary)',
                            background: 'var(--bg-accent-dim)',
                            border: '1px solid var(--border-dim)',
                            borderRadius: '10px',
                            padding: '2px 8px',
                            flexShrink: 0,
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          {items.length}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginTop: 'auto' }}>
                        {items.slice(0, 3).map((item) => (
                          <span
                            key={item.id}
                            style={{
                              fontSize: '11px',
                              color: 'var(--text-muted)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            · {item.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ===================== EXPLORE SCREEN ===================== */}
          {screen === 'explore' && (
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '26px 36px 90px' }} className="animate-fade-in">
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <div
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 700,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-gold)',
                      marginBottom: '7px',
                    }}
                  >
                    Explore the archive
                  </div>
                  <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '36px', color: 'var(--text-primary)', lineHeight: 1 }}>
                    {exploreCat === 'All' ? 'The whole archive' : exploreCat}
                  </h1>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {filteredExplore.length} entries found
                </span>
              </div>

              {/* Filter pill bar */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 14px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '8px',
                  marginBottom: '20px',
                  position: 'sticky',
                  top: 0,
                  zIndex: 5,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', flex: 1, minWidth: 0 }}>
                  {['All', ...categoryNames].map((cat) => {
                    const isActive = exploreCat === cat;
                    return (
                      <span
                        key={cat}
                        onClick={() => setExploreCat(cat)}
                        style={{
                          fontSize: '11px',
                          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                          background: isActive ? 'var(--bg-accent-dim)' : 'var(--bg-input)',
                          border: `1px solid ${isActive ? 'var(--border-bright)' : 'var(--border-dim)'}`,
                          borderRadius: '14px',
                          padding: '4px 10px',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          transition: 'var(--transition-smooth)',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) e.currentTarget.style.borderColor = 'var(--border-bright)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) e.currentTarget.style.borderColor = 'var(--border-dim)';
                        }}
                      >
                        {cat}
                      </span>
                    );
                  })}
                </div>
                
                {/* Sort selection */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    paddingLeft: '12px',
                    borderLeft: '1px solid var(--border-dim)',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginRight: '6px', letterSpacing: '0.06em', fontWeight: 600 }}>
                    SORT
                  </span>
                  {[
                    { key: 'trending', label: 'Trending' },
                    { key: 'newest', label: 'Newest' },
                    { key: 'deepest', label: 'Deepest' },
                    { key: 'saved', label: 'Starred' }
                  ].map((opt) => {
                    const isActive = exploreSort === opt.key;
                    return (
                      <span
                        key={opt.key}
                        onClick={() => setExploreSort(opt.key as any)}
                        style={{
                          fontSize: '11px',
                          color: isActive ? 'var(--accent-gold)' : 'var(--text-secondary)',
                          background: isActive ? 'var(--bg-accent-dim)' : 'transparent',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          transition: 'var(--transition-smooth)',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                        }}
                      >
                        {opt.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Grid or Fallback */}
              {filteredExplore.length === 0 ? (
                <div
                  style={{
                    padding: '60px 20px',
                    textAlign: 'center',
                    background: 'var(--bg-secondary)',
                    border: '1px dashed var(--border-dim)',
                    borderRadius: '10px',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Nothing in this corner of the archive
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                    No entries match your search/filters yet. Try clearing the search or choosing another category.
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                  {filteredExplore.map((topic) => (
                    <TopicCard key={topic.id} topic={topic} onOpen={openDeeper} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ===================== TOPIC VIEW SCREEN ===================== */}
          {screen === 'topic' && (
            <div style={{ display: 'flex', gap: '0', alignItems: 'flex-start' }} className="animate-fade-in">
              <article style={{ flex: 1, minWidth: 0, maxWidth: '780px', margin: '0 auto', padding: '26px 40px 80px' }}>
                {/* Breadcrumbs */}
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px', fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '18px' }}>
                  {breadcrumbs.map((cb, idx) => (
                    <React.Fragment key={idx}>
                      <span
                        onClick={cb.onClick}
                        style={{ cursor: cb.cursor, transition: 'var(--transition-smooth)' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-gold)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                      >
                        {cb.label}
                      </span>
                      <span style={{ color: 'var(--border-bright)', margin: '0 2px' }}>{cb.sep}</span>
                    </React.Fragment>
                  ))}
                  {path.map((pid, idx) => {
                    const t = allTopics.find((top) => top.id === pid);
                    if (!t) return null;
                    const isLast = idx === path.length - 1;
                    return (
                      <React.Fragment key={pid}>
                        <span
                          onClick={() => truncPath(idx)}
                          style={{
                            cursor: isLast ? 'default' : 'pointer',
                            color: isLast ? 'var(--accent-gold)' : 'var(--text-muted)',
                            fontWeight: isLast ? 600 : 400,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {t.title}
                        </span>
                        {!isLast && <span style={{ color: 'var(--border-bright)', margin: '0 2px' }}>›</span>}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Heading details */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <span
                    onClick={() => goExplore(currentTopic.category)}
                    style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-gold)', cursor: 'pointer' }}
                  >
                    {currentTopic.category}
                  </span>
                  <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--border-bright)' }} />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        width: '6px',
                        height: '6px',
                        background: 'var(--accent-gold)',
                        transform: 'rotate(45deg)',
                      }}
                    />
                    Path Depth {path.length}
                  </span>
                </div>

                <h1
                  style={{
                    margin: '0 0 16px',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 600,
                    fontSize: '44px',
                    lineHeight: 1.05,
                    letterSpacing: '0.005em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {currentTopic.title}
                </h1>

                {/* Author metrics footer */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px',
                    paddingBottom: '16px',
                    marginBottom: '24px',
                    borderBottom: '1px solid var(--border-dim)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--bg-accent-dim), var(--bg-secondary))',
                        border: '1px solid var(--border-medium)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-serif)',
                        fontSize: '13px',
                        color: 'var(--accent-gold)',
                        fontWeight: 600,
                      }}
                    >
                      {currentTopic.author.username[0].toUpperCase()}
                    </div>
                    <div style={{ lineHeight: 1.25 }}>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-primary)', fontWeight: 600 }}>{currentTopic.author.username}</div>
                      <div style={{ fontSize: '10.5px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        Archivist · Lvl {currentTopic.author.level}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginLeft: 'auto', fontSize: '11.5px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                    <span>{formatNumber(currentTopic.views)} reads</span>
                    <span>{formatNumber(currentTopic.saves)} saved</span>
                    <span>{currentTopic.readTime} min read</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      onClick={() => toggleSave(currentTopic.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        height: '32px',
                        padding: '0 12px',
                        background: isSaved ? 'var(--bg-accent-dim)' : 'var(--bg-input)',
                        border: `1px solid ${isSaved ? 'var(--border-bright)' : 'var(--border-dim)'}`,
                        borderRadius: '5px',
                        color: isSaved ? 'var(--accent-gold)' : 'var(--text-secondary)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)',
                      }}
                      onMouseEnter={(e) => {
                        if (!isSaved) e.currentTarget.style.borderColor = 'var(--border-bright)';
                      }}
                      onMouseLeave={(e) => {
                        if (!isSaved) e.currentTarget.style.borderColor = 'var(--border-dim)';
                      }}
                    >
                      <span>{isSaved ? '★' : '☆'}</span>
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                    <button
                      style={{
                        width: '32px',
                        height: '32px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-dim)',
                        borderRadius: '5px',
                        color: 'var(--text-muted)',
                        fontSize: '13px',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-bright)';
                        e.currentTarget.style.color = 'var(--accent-gold)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-dim)';
                        e.currentTarget.style.color = 'var(--text-muted)';
                      }}
                      title="Report Flag"
                    >
                      ⚑
                    </button>
                  </div>
                </div>

                {/* Article Block rendering */}
                <div>{renderArticleBody(currentTopic)}</div>

                {/* Sources & References */}
                {currentTopic.sources && currentTopic.sources.length > 0 && (
                  <div
                    style={{
                      marginTop: '34px',
                      padding: '16px 18px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-dim)',
                      borderRadius: '8px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        marginBottom: '10px',
                      }}
                    >
                      Sources &amp; Threads
                    </div>
                    {currentTopic.sources.map((src, sidx) => (
                      <div
                        key={sidx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '9px',
                          padding: '6px 0',
                          fontSize: '12px',
                          color: 'var(--text-secondary)',
                          borderBottom: sidx < currentTopic.sources.length - 1 ? '1px solid #14120f' : 'none',
                        }}
                      >
                        <span style={{ color: 'var(--border-medium)', fontSize: '10px' }}>◇</span>
                        <span>{src}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Local Storage Comments Area */}
                <CommentsSection topicId={currentTopic.id} />

                {/* Related Adjacent cards */}
                <div style={{ marginTop: '46px' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <h2
                      style={{
                        margin: 0,
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 600,
                        fontSize: '26px',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Adjacent threads
                    </h2>
                    <span
                      onClick={randomTopic}
                      style={{
                        fontSize: '12px',
                        color: 'var(--accent-gold)',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-gold-hover)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--accent-gold)'}
                    >
                      ↯ jump somewhere unexpected
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    {similarTopics.map((topic) => (
                      <TopicCard key={topic.id} topic={topic} onOpen={openDeeper} />
                    ))}
                  </div>
                </div>
              </article>

              {/* RIGHT RAIL SIDEBAR */}
              <aside style={{ width: '300px', flexShrink: 0, padding: '26px 24px 80px 0', position: 'sticky', top: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* Deeper topics card container */}
                <div
                  style={{
                    padding: '16px',
                    background: 'linear-gradient(160deg, #14120f, #090807)',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '8px',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--text-primary)', marginBottom: '4px', fontWeight: 600 }}>
                    Go deeper
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: '14px' }}>
                    The next layer down. Each leads further from where you began.
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {deeperTopics.length === 0 ? (
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '10px 0' }}>
                        No deeper layers linked to this thread yet.
                      </div>
                    ) : (
                      deeperTopics.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => openDeeper(c.id)}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            padding: '10px 12px',
                            background: 'var(--bg-input)',
                            border: '1px solid var(--border-dim)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'var(--transition-smooth)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-bright)';
                            e.currentTarget.style.background = 'var(--bg-card-hover)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-dim)';
                            e.currentTarget.style.background = 'var(--bg-input)';
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                            <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}>
                              {c.category}
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontSize: '9.5px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                              Depth {c.depthScore}
                            </span>
                          </div>
                          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', lineHeight: 1.15, color: 'var(--text-primary)', fontWeight: 500 }}>
                            {c.title}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <button
                    onClick={randomTopic}
                    style={{
                      width: '100%',
                      marginTop: '12px',
                      height: '36px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      background: 'var(--bg-accent-dim)',
                      border: '1px solid var(--border-medium)',
                      borderRadius: '6px',
                      color: 'var(--accent-gold)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-bright)';
                      e.currentTarget.style.background = 'var(--bg-accent-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-medium)';
                      e.currentTarget.style.background = 'var(--bg-accent-dim)';
                    }}
                  >
                    ↯ Random related jump
                  </button>
                </div>

                {/* Sidebar related ranks listing */}
                <div
                  style={{
                    padding: '16px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '8px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      marginBottom: '12px',
                    }}
                  >
                    Related rabbit holes
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                    {sideRelatedTopics.length === 0 ? (
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '10px 0' }}>
                        No adjacent files discovered.
                      </div>
                    ) : (
                      sideRelatedTopics.map((c, i) => (
                        <div
                          key={c.id}
                          onClick={() => openDeeper(c.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            padding: '8px 4px',
                            borderBottom: i < sideRelatedTopics.length - 1 ? '1px solid var(--border-dim)' : 'none',
                            cursor: 'pointer',
                            transition: 'var(--transition-smooth)',
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-accent-dim)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', color: 'var(--border-bright)', width: '16px', textAlign: 'right', flexShrink: 0, paddingTop: '1px', fontWeight: 600 }}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: '2px', fontWeight: 500 }}>
                              {c.title}
                            </div>
                            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                              {c.category} · {formatNumber(c.saves)} saved
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>

      {/* SUBMIT DIALOG MODAL */}
      <SubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onSubmit={handleAddTopic}
      />
    </div>
  );
};
