import React from 'react';
import type { Topic } from '../data/topics';

interface TopicCardProps {
  topic: Topic;
  onOpen: (id: string) => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic, onOpen }) => {
  const getDepthColor = (depth: number) => {
    if (depth >= 8) return '#cfa861'; // Gold
    if (depth >= 6) return '#aba18e'; // Muted
    return '#6e6556'; // Dim
  };

  const formatNumber = (num: number) => {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num.toString();
  };

  return (
    <div
      onClick={() => onOpen(topic.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onOpen(topic.id);
        }
      }}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '16px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-dim)',
        borderRadius: '8px',
        cursor: 'pointer',
        overflow: 'hidden',
        transition: 'var(--transition-smooth)',
      }}
      className="topic-card animate-fade-in"
      // Hover styles applied using inline JS handlers for complete framework-less style modularity
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-bright)';
        e.currentTarget.style.background = 'var(--bg-card-hover)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        const bar = e.currentTarget.querySelector('.tc-bar') as HTMLElement;
        if (bar) bar.style.opacity = '1';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-dim)';
        e.currentTarget.style.background = 'var(--bg-card)';
        e.currentTarget.style.transform = 'none';
        const bar = e.currentTarget.querySelector('.tc-bar') as HTMLElement;
        if (bar) bar.style.opacity = '0';
      }}
    >
      {/* Dynamic left border highlight on hover */}
      <div
        className="tc-bar"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '3px',
          background: 'linear-gradient(180deg, var(--accent-gold), var(--accent-gold-dark))',
          opacity: 0,
          transition: 'opacity 0.2s ease',
        }}
      />
      
      {/* Category and Depth Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span
          style={{
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
          }}
        >
          {topic.category}
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '10.5px',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '5px',
              height: '5px',
              borderRadius: '1px',
              backgroundColor: getDepthColor(topic.depthScore),
              transform: 'rotate(45deg)',
            }}
          />
          Depth {topic.depthScore}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          margin: 0,
          fontFamily: 'var(--font-serif)',
          fontWeight: 600,
          fontSize: '20px',
          lineHeight: 1.15,
          color: 'var(--text-primary)',
          letterSpacing: '0.01em',
        }}
      >
        {topic.title}
      </h3>

      {/* Description Excerpt */}
      <p
        style={{
          margin: 0,
          fontSize: '12.5px',
          lineHeight: 1.5,
          color: 'var(--text-secondary)',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {/* Helper to extract excerpt text from body blocks */}
        {topic.body.find((b) => b.t === 'lead')?.x as string || 
         (topic.body.find((b) => b.t === 'p')?.x as string) || 
         ''}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px' }}>
        {topic.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: '10px',
              color: 'var(--text-secondary)',
              background: 'var(--bg-accent-dim)',
              border: '1px solid var(--border-dim)',
              borderRadius: '4px',
              padding: '2px 6px',
              fontFamily: 'var(--font-sans)',
            }}
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Metadata footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginTop: 'auto',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-dim)',
          fontSize: '10.5px',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <span>{formatNumber(topic.views)} reads</span>
        <span>{formatNumber(topic.saves)} saved</span>
        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>{topic.readTime} min</span>
      </div>
    </div>
  );
};
