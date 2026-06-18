import React, { useState, useEffect } from 'react';

interface Comment {
  id: string;
  username: string;
  level: number;
  content: string;
  timestamp: number;
}

interface CommentsSectionProps {
  topicId: string;
}

// Pre-seeded comments to make the archive feel alive
const SEED_COMMENTS: Record<string, Comment[]> = {
  'cicada-3301': [
    {
      id: 'c1',
      username: 'decipher_ghost',
      level: 6,
      content: 'Has anyone made any progress on page 23 of the Liber Primus? The Gematria cipher seems to lead to a dead-end link, or maybe the hosting server is down after all these years.',
      timestamp: Date.now() - 36 * 3600 * 1000 // 36 hours ago
    },
    {
      id: 'c2',
      username: 'liber_primus',
      level: 7,
      content: 'Some runic patterns repeat. Look at the checksums on the footer of page 23. They do not match a simple Vigenère. It is likely a multi-layered matrix cipher.',
      timestamp: Date.now() - 12 * 3600 * 1000 // 12 hours ago
    },
    {
      id: 'c3',
      username: 'runic_nomad',
      level: 2,
      content: 'I still believe the private forum they ran was just a test of cryptographic coordination. The real payload was the journey itself.',
      timestamp: Date.now() - 2 * 3600 * 1000 // 2 hours ago
    }
  ],
  'markovian-parallax': [
    {
      id: 'c4',
      username: 'usenet_elder',
      level: 9,
      content: 'I was on alt.religion.christian when these started flooding in. It felt like watching an early automated system breathing for the first time. Very surreal.',
      timestamp: Date.now() - 5 * 24 * 3600 * 1000 // 5 days ago
    },
    {
      id: 'c5',
      username: 'cypher_analyst',
      level: 4,
      content: 'The Susan Lindauer connection is the weirdest part of this. Why would a congressional staffer be linked to Usenet spam? Maybe an early experiment in digital disinformation?',
      timestamp: Date.now() - 1 * 24 * 3600 * 1000 // 1 day ago
    }
  ],
  'dead-internet-theory': [
    {
      id: 'c6',
      username: 'ghost_in_feed',
      level: 6,
      content: 'Look at modern Twitter/X. The replies are literally just AI bots scraping the main post and generating generic responses. The theory is turning from a creepy hypothesis into a daily reality.',
      timestamp: Date.now() - 48 * 3600 * 1000 // 48 hours ago
    },
    {
      id: 'c7',
      username: 'neon_hustler',
      level: 3,
      content: 'If the bots are training on bot data, does the internet eventually turn into a static loop? Webdriver Torso seems like an early prototype of this behavior.',
      timestamp: Date.now() - 6 * 3600 * 1000 // 6 hours ago
    }
  ],
  'the-backrooms': [
    {
      id: 'c8',
      username: 'noclip_seeker',
      level: 5,
      content: 'Level 0 is still the most atmospheric. The smell of the carpet is what always gets described in the early forum logs. Absolute sensory isolation.',
      timestamp: Date.now() - 3 * 24 * 3600 * 1000
    }
  ]
};

export const CommentsSection: React.FC<CommentsSectionProps> = ({ topicId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentText, setNewCommentText] = useState('');

  // Load comments
  useEffect(() => {
    const storageKey = `elfaria_comments_${topicId}`;
    const stored = localStorage.getItem(storageKey);
    
    if (stored) {
      setComments(JSON.parse(stored));
    } else {
      // Seed initial comments if available, otherwise empty list
      const seed = SEED_COMMENTS[topicId] || [];
      setComments(seed);
      localStorage.setItem(storageKey, JSON.stringify(seed));
    }
  }, [topicId]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: `c_${Date.now()}`,
      username: 'vagabond',
      level: 1, // User's custom guest level
      content: newCommentText,
      timestamp: Date.now()
    };

    const updated = [...comments, newComment];
    setComments(updated);
    localStorage.setItem(`elfaria_comments_${topicId}`, JSON.stringify(updated));
    setNewCommentText('');
  };

  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div style={{ marginTop: '34px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-dim)', paddingBottom: '8px' }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--text-primary)', fontWeight: 600 }}>
          Archivist Discussion
        </h3>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {comments.length} logs recorded
        </span>
      </div>

      {/* Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {comments.length === 0 ? (
          <div
            style={{
              padding: '24px',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
              border: '1px dashed var(--border-dim)',
              borderRadius: '8px',
              color: 'var(--text-muted)',
              fontSize: '12.5px',
            }}
          >
            No records found. Post a comment to begin the thread logs.
          </div>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              style={{
                padding: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-dim)',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
              className="animate-fade-in"
            >
              {/* User Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--bg-accent-dim), var(--bg-secondary))',
                    border: '1px solid var(--border-medium)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '11px',
                    color: 'var(--accent-gold)',
                    fontWeight: 600,
                  }}
                >
                  {comment.username[0].toUpperCase()}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {comment.username}
                  </span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Lvl {comment.level}
                  </span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto', fontFamily: 'var(--font-mono)' }}>
                  {formatTime(comment.timestamp)}
                </span>
              </div>

              {/* Text */}
              <p
                style={{
                  fontSize: '13.5px',
                  lineHeight: '1.5',
                  color: 'var(--text-secondary)',
                  wordBreak: 'break-word',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {comment.content}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handlePostComment} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
        <textarea
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          placeholder="Log your findings or theories..."
          rows={3}
          style={{
            width: '100%',
            padding: '12px',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-dim)',
            borderRadius: '6px',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            outline: 'none',
            resize: 'vertical',
            transition: 'var(--transition-smooth)',
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--border-bright)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border-dim)'}
        />
        <button
          type="submit"
          disabled={!newCommentText.trim()}
          style={{
            alignSelf: 'flex-end',
            height: '34px',
            padding: '0 16px',
            background: newCommentText.trim()
              ? 'linear-gradient(180deg, var(--accent-gold), var(--accent-gold-dark))'
              : 'var(--bg-accent-dim)',
            border: '1px solid var(--border-medium)',
            borderRadius: '6px',
            color: newCommentText.trim() ? '#100f0c' : 'var(--text-muted)',
            fontSize: '12px',
            fontWeight: 700,
            cursor: newCommentText.trim() ? 'pointer' : 'not-allowed',
            transition: 'var(--transition-smooth)',
          }}
        >
          Add Logs
        </button>
      </form>
    </div>
  );
};
