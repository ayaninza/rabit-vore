import React, { useState } from 'react';
import type { Topic, TopicBlock } from '../data/topics';

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newTopic: Topic) => void;
}

export const SubmitModal: React.FC<SubmitModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Internet Mysteries');
  const [readTime, setReadTime] = useState(5);
  const [depthScore, setDepthScore] = useState(5);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [sources, setSources] = useState('');
  
  const categories = [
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

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim() || !content.trim()) {
      alert('Please fill in all required fields (Title, Excerpt, and Content).');
      return;
    }

    const newId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const bodyBlocks: TopicBlock[] = [
      { t: 'lead', x: excerpt },
      { t: 'p', x: content }
    ];

    const parsedTags = tags
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);

    const parsedSources = sources
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const newTopic: Topic = {
      id: newId,
      title,
      slug: newId,
      category,
      tags: parsedTags.length > 0 ? parsedTags : ['submitted'],
      depthScore,
      readTime,
      saves: 0,
      views: 0,
      status: 'published',
      author: { id: 'user', username: 'vagabond_guest', level: 1 },
      createdAt: Date.now(),
      relatedTopics: [],
      sources: parsedSources.length > 0 ? parsedSources : ['User Submission'],
      body: bodyBlocks
    };

    onSubmit(newTopic);
    onClose();
    
    // Reset form
    setTitle('');
    setCategory('Internet Mysteries');
    setReadTime(5);
    setDepthScore(5);
    setExcerpt('');
    setContent('');
    setTags('');
    setSources('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: 'rgba(5, 5, 4, 0.75)',
        backdropFilter: 'blur(5px)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '580px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-medium)',
          borderRadius: '12px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-in elf-scroll"
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-primary)' }}>
              Submit a Thread
            </h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Add a new mystery, lost event, or anomaly to the archive.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              fontSize: '20px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            &times;
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Title */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Thread Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. The Hum, Cicada 3301..."
              required
              style={{
                width: '100%',
                height: '38px',
                padding: '0 12px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-dim)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                outline: 'none',
              }}
            />
          </div>

          {/* Row: Category & Read Time */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: '100%',
                  height: '38px',
                  padding: '0 12px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Read Time (Minutes)
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={readTime}
                onChange={(e) => setReadTime(parseInt(e.target.value) || 5)}
                style={{
                  width: '100%',
                  height: '38px',
                  padding: '0 12px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Depth Score */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Archive Depth Score
              </label>
              <span style={{ fontSize: '11px', color: 'var(--accent-gold)', fontFamily: 'var(--font-mono)' }}>
                Level {depthScore} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={depthScore}
              onChange={(e) => setDepthScore(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                outline: 'none',
                background: 'var(--border-dim)',
                cursor: 'pointer',
              }}
            />
          </div>

          {/* Excerpt */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Short Summary / Excerpt *
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Provide a brief 1-2 sentence overview of the mystery..."
              required
              rows={2}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-dim)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                outline: 'none',
                resize: 'vertical',
              }}
            />
          </div>

          {/* Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Thread Content / Body *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write the full narrative context here..."
              required
              rows={5}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-dim)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                outline: 'none',
                resize: 'vertical',
              }}
            />
          </div>

          {/* Row: Tags & Sources */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Tags (Comma Separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. cryptography, unsolved"
                style={{
                  width: '100%',
                  height: '38px',
                  padding: '0 12px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Sources (Comma Separated)
              </label>
              <input
                type="text"
                value={sources}
                onChange={(e) => setSources(e.target.value)}
                placeholder="e.g. Wikipedia, Forum Thread..."
                style={{
                  width: '100%',
                  height: '38px',
                  padding: '0 12px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Submit Actions */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                height: '38px',
                padding: '0 16px',
                background: 'transparent',
                border: '1px solid var(--border-dim)',
                borderRadius: '6px',
                color: 'var(--text-secondary)',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                height: '38px',
                padding: '0 16px',
                background: 'linear-gradient(180deg, var(--accent-gold), var(--accent-gold-dark))',
                border: '1px solid var(--border-medium)',
                borderRadius: '6px',
                color: '#100f0c',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Submit Thread
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
