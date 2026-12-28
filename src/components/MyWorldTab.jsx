import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  Film,
  Gift,
  Grid,
  ListChecks,
  Music,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { getTodayKey } from '../data/initialData';

const SECTIONS = [
  { id: 'bingo', label: 'Self-Care Bingo', icon: Grid },
  { id: 'proud', label: "Things I'm Proud Of", icon: Award },
  { id: 'bucket', label: 'Bucket List', icon: ListChecks },
  { id: 'reading', label: 'Reading Tracker', icon: BookOpen },
  { id: 'wishlist', label: 'Wishlist', icon: Gift },
  { id: 'watchlist', label: 'Watchlist', icon: Film },
  { id: 'playlist', label: 'Playlist Corner', icon: Music },
  { id: 'travel', label: 'Dream Travel', icon: Compass },
];

function countBingos(tiles) {
  if (!tiles || tiles.length < 16) return 0;
  const lines = [
    [0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15], // rows
    [0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15], // cols
    [0, 5, 10, 15], [3, 6, 9, 12], // diagonals
  ];
  return lines.filter((line) => line.every((idx) => tiles[idx]?.done)).length;
}

export default function MyWorldTab({ data, onUpdateData }) {
  const [section, setSection] = useState('bingo');

  // Form states
  const [proudText, setProudText] = useState('');
  const [bucketText, setBucketText] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [bookPages, setBookPages] = useState('');
  const [wishTitle, setWishTitle] = useState('');
  const [wishNote, setWishNote] = useState('');
  const [watchTitle, setWatchTitle] = useState('');
  const [watchType, setWatchType] = useState('Movie');
  const [playTitle, setPlayTitle] = useState('');
  const [playVibe, setPlayVibe] = useState('');
  const [playUrl, setPlayUrl] = useState('');
  const [travelPlace, setTravelPlace] = useState('');
  const [travelNote, setTravelNote] = useState('');

  const bingoTiles = data.bingoTiles || [];
  const bingoCount = countBingos(bingoTiles);
  const proudOf = data.proudOf || [];
  const bucketList = data.bucketList || [];
  const readingList = data.readingList || [];
  const wishlist = data.wishlist || [];
  const watchlist = data.watchlist || [];
  const playlists = data.playlists || [];
  const dreamTravel = data.dreamTravel || [];

  // Bingo handlers
  const toggleBingo = (id) => {
    onUpdateData((prev) => ({
      ...prev,
      bingoTiles: (prev.bingoTiles || []).map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    }));
  };

  const resetBingo = () => {
    onUpdateData((prev) => ({
      ...prev,
      bingoTiles: (prev.bingoTiles || []).map((t) => ({ ...t, done: false })),
    }));
  };

  // Proud of
  const addProud = (e) => {
    e.preventDefault();
    if (!proudText.trim()) return;
    onUpdateData((prev) => ({
      ...prev,
      proudOf: [
        { id: `pr_${Date.now()}`, text: proudText.trim(), date: getTodayKey() },
        ...(prev.proudOf || []),
      ],
    }));
    setProudText('');
  };

  // Bucket list
  const addBucket = (e) => {
    e.preventDefault();
    if (!bucketText.trim()) return;
    onUpdateData((prev) => ({
      ...prev,
      bucketList: [
        ...(prev.bucketList || []),
        { id: `bk_${Date.now()}`, title: bucketText.trim(), done: false },
      ],
    }));
    setBucketText('');
  };

  // Reading tracker
  const addBook = (e) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;
    const total = Math.max(1, parseInt(bookPages, 10) || 200);
    onUpdateData((prev) => ({
      ...prev,
      readingList: [
        {
          id: `rd_${Date.now()}`,
          title: bookTitle.trim(),
          author: bookAuthor.trim() || 'Author',
          currentPage: 0,
          totalPages: total,
          status: 'Reading',
        },
        ...(prev.readingList || []),
      ],
    }));
    setBookTitle('');
    setBookAuthor('');
    setBookPages('');
  };

  const bumpBookPages = (id, delta) => {
    onUpdateData((prev) => ({
      ...prev,
      readingList: (prev.readingList || []).map((b) => {
        if (b.id !== id) return b;
        const nextPage = Math.max(0, Math.min(b.totalPages, b.currentPage + delta));
        return {
          ...b,
          currentPage: nextPage,
          status: nextPage >= b.totalPages ? 'Finished' : nextPage > 0 ? 'Reading' : 'Want to read',
        };
      }),
    }));
  };

  // Wishlist
  const addWish = (e) => {
    e.preventDefault();
    if (!wishTitle.trim()) return;
    onUpdateData((prev) => ({
      ...prev,
      wishlist: [
        ...(prev.wishlist || []),
        { id: `wl_${Date.now()}`, title: wishTitle.trim(), note: wishNote.trim(), bought: false },
      ],
    }));
    setWishTitle('');
    setWishNote('');
  };

  // Watchlist
  const addWatch = (e) => {
    e.preventDefault();
    if (!watchTitle.trim()) return;
    onUpdateData((prev) => ({
      ...prev,
      watchlist: [
        ...(prev.watchlist || []),
        { id: `wt_${Date.now()}`, title: watchTitle.trim(), type: watchType, status: 'To Watch' },
      ],
    }));
    setWatchTitle('');
  };

  const cycleWatchStatus = (id) => {
    const order = ['To Watch', 'Watching', 'Watched'];
    onUpdateData((prev) => ({
      ...prev,
      watchlist: (prev.watchlist || []).map((w) => {
        if (w.id !== id) return w;
        const next = order[(order.indexOf(w.status) + 1) % order.length];
        return { ...w, status: next };
      }),
    }));
  };

  // Playlist
  const addPlaylist = (e) => {
    e.preventDefault();
    if (!playTitle.trim()) return;
    onUpdateData((prev) => ({
      ...prev,
      playlists: [
        ...(prev.playlists || []),
        { id: `pl_${Date.now()}`, title: playTitle.trim(), vibe: playVibe.trim() || 'Cozy mood', url: playUrl.trim() },
      ],
    }));
    setPlayTitle('');
    setPlayVibe('');
    setPlayUrl('');
  };

  // Travel
  const addTravel = (e) => {
    e.preventDefault();
    if (!travelPlace.trim()) return;
    onUpdateData((prev) => ({
      ...prev,
      dreamTravel: [
        ...(prev.dreamTravel || []),
        { id: `tr_${Date.now()}`, place: travelPlace.trim(), note: travelNote.trim(), status: 'Dreaming' },
      ],
    }));
    setTravelPlace('');
    setTravelNote('');
  };

  const cycleTravelStatus = (id) => {
    const order = ['Dreaming', 'Planned', 'Visited'];
    onUpdateData((prev) => ({
      ...prev,
      dreamTravel: (prev.dreamTravel || []).map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      }),
    }));
  };

  const removeFromList = (key, id) => {
    onUpdateData((prev) => ({
      ...prev,
      [key]: (prev[key] || []).filter((item) => item.id !== id),
    }));
  };

  return (
    <div className="fade-in-up">
      <div style={{ marginBottom: 22 }}>
        <span className="micro-label">PROJECT ME · MY WORLD</span>
        <h1 className="serif" style={{ fontSize: 38, fontWeight: 500, marginTop: 4 }}>
          Little corners <span className="serif-italic" style={{ color: 'var(--accent)' }}>just for you</span>.
        </h1>
      </div>

      {/* Sub-navigation Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
        {SECTIONS.map((s) => {
          const Icon = s.icon;
          const active = section === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className="pill-btn"
              style={{
                padding: '8px 15px',
                fontSize: 12.5,
                background: active ? 'var(--btn-bg)' : 'var(--surface)',
                color: active ? 'var(--btn-text)' : 'var(--text-secondary)',
                border: active ? '1px solid transparent' : '1px solid var(--border)',
              }}
            >
              <Icon size={14} /> {s.label}
            </button>
          );
        })}
      </div>

      {/* 1. SELF-CARE BINGO */}
      {section === 'bingo' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            <div>
              <span className="micro-label">4×4 SELF-CARE BINGO</span>
              <h2 className="serif" style={{ fontSize: 26, marginTop: 4 }}>
                {bingoCount > 0 ? `✦ Bingo! ${bingoCount} completed ${bingoCount === 1 ? 'line' : 'lines'}` : 'Tap squares as you care for yourself'}
              </h2>
            </div>
            <button className="pill-btn pill-btn-ghost" style={{ fontSize: 12, padding: '7px 14px' }} onClick={resetBingo}>
              <RotateCcw size={13} /> Reset board
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}>
            {bingoTiles.map((tile) => (
              <button
                key={tile.id}
                onClick={() => toggleBingo(tile.id)}
                style={{
                  minHeight: 84,
                  padding: 12,
                  borderRadius: 14,
                  background: tile.done ? 'var(--accent-soft)' : 'rgba(0,0,0,0.14)',
                  border: tile.done ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: tile.done ? 600 : 400,
                  color: tile.done ? 'var(--text-primary)' : 'var(--text-secondary)',
                  transition: 'all 0.18s ease',
                }}
              >
                {tile.done && <Sparkles size={13} color="var(--accent)" />}
                <span>{tile.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2. THINGS I'M PROUD OF */}
      {section === 'proud' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">THINGS I&apos;M PROUD OF</span>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 4, marginBottom: 14 }}>
            Your jar of real wins &amp; quiet bravery
          </h2>
          <form onSubmit={addProud} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <input
              className="input-glass"
              style={{ flex: 1 }}
              placeholder="Write something you're proud of today..."
              value={proudText}
              onChange={(e) => setProudText(e.target.value)}
            />
            <button type="submit" className="pill-btn pill-btn-primary">
              <Plus size={14} /> Add win
            </button>
          </form>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {proudOf.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No wins saved yet — add your first one above!</p>
            ) : (
              proudOf.map((p) => (
                <div key={p.id} style={{ padding: 14, borderRadius: 14, background: 'rgba(0,0,0,0.16)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span className="micro-label">{p.date}</span>
                    <button onClick={() => removeFromList('proudOf', p.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                  </div>
                  <p className="serif-italic" style={{ fontSize: 17, color: 'var(--text-primary)' }}>&ldquo;{p.text}&rdquo;</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 3. PERSONAL BUCKET LIST */}
      {section === 'bucket' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <span className="micro-label">PERSONAL BUCKET LIST</span>
              <h2 className="serif" style={{ fontSize: 26, marginTop: 4 }}>Experiences to live</h2>
            </div>
            <span className="micro-label">{bucketList.filter((b) => b.done).length}/{bucketList.length} LIVED</span>
          </div>
          <form onSubmit={addBucket} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <input
              className="input-glass"
              style={{ flex: 1 }}
              placeholder="Add a dream experience..."
              value={bucketText}
              onChange={(e) => setBucketText(e.target.value)}
            />
            <button type="submit" className="pill-btn pill-btn-primary"><Plus size={14} /> Add</button>
          </form>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {bucketList.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Add your first bucket list dream above.</p>
            ) : (
              bucketList.map((item) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)' }}>
                  <button
                    onClick={() => onUpdateData((p) => ({
                      ...p,
                      bucketList: (p.bucketList || []).map((b) => b.id === item.id ? { ...b, done: !b.done } : b),
                    }))}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, textAlign: 'left' }}
                  >
                    <span className={`check-circle ${item.done ? 'checked' : ''}`}>{item.done && <Check size={11} strokeWidth={3} />}</span>
                    <span style={{ fontSize: 13.5, textDecoration: item.done ? 'line-through' : 'none', color: item.done ? 'var(--text-muted)' : 'var(--text-primary)' }}>{item.title}</span>
                  </button>
                  <button onClick={() => removeFromList('bucketList', item.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 4. READING TRACKER */}
      {section === 'reading' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">READING TRACKER</span>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 4, marginBottom: 14 }}>Books &amp; pages</h2>
          <form onSubmit={addBook} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <input className="input-glass" style={{ flex: '1 1 180px' }} placeholder="Book title..." value={bookTitle} onChange={(e) => setBookTitle(e.target.value)} />
            <input className="input-glass" style={{ flex: '1 1 130px' }} placeholder="Author" value={bookAuthor} onChange={(e) => setBookAuthor(e.target.value)} />
            <input className="input-glass" style={{ width: 110 }} type="number" placeholder="Total pages" value={bookPages} onChange={(e) => setBookPages(e.target.value)} />
            <button type="submit" className="pill-btn pill-btn-primary"><Plus size={14} /> Add book</button>
          </form>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
            {readingList.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No books added yet.</p>
            ) : (
              readingList.map((b) => {
                const pct = Math.round((b.currentPage / b.totalPages) * 100);
                return (
                  <div key={b.id} style={{ padding: 14, borderRadius: 14, background: 'rgba(0,0,0,0.16)', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{b.title}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{b.author} · {b.status}</div>
                      </div>
                      <button onClick={() => removeFromList('readingList', b.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                    </div>
                    <div style={{ height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.1)', margin: '10px 0 8px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5 }}>
                      <span>{b.currentPage} / {b.totalPages} pages ({pct}%)</span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button onClick={() => bumpBookPages(b.id, -10)} style={{ padding: '2px 7px', borderRadius: 6, background: 'rgba(255,255,255,0.08)' }}>-10</button>
                        <button onClick={() => bumpBookPages(b.id, 10)} style={{ padding: '2px 7px', borderRadius: 6, background: 'rgba(255,255,255,0.08)' }}>+10</button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* 5. WISHLIST */}
      {section === 'wishlist' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">WISHLIST</span>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 4, marginBottom: 14 }}>Things you&apos;d love to own or gift yourself</h2>
          <form onSubmit={addWish} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <input className="input-glass" style={{ flex: '1 1 200px' }} placeholder="Item name..." value={wishTitle} onChange={(e) => setWishTitle(e.target.value)} />
            <input className="input-glass" style={{ flex: '1 1 140px' }} placeholder="Price / note (optional)" value={wishNote} onChange={(e) => setWishNote(e.target.value)} />
            <button type="submit" className="pill-btn pill-btn-primary"><Plus size={14} /> Add</button>
          </form>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {wishlist.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Your wishlist is empty.</p>
            ) : (
              wishlist.map((w) => (
                <div key={w.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)' }}>
                  <button
                    onClick={() => onUpdateData((p) => ({ ...p, wishlist: (p.wishlist || []).map((x) => x.id === w.id ? { ...x, bought: !x.bought } : x) }))}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, textAlign: 'left' }}
                  >
                    <span className={`check-circle ${w.bought ? 'checked' : ''}`}>{w.bought && <Check size={11} strokeWidth={3} />}</span>
                    <div>
                      <div style={{ fontSize: 13.5, textDecoration: w.bought ? 'line-through' : 'none' }}>{w.title}</div>
                      {w.note && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{w.note}</div>}
                    </div>
                  </button>
                  <button onClick={() => removeFromList('wishlist', w.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 6. MOVIE & SERIES WATCHLIST */}
      {section === 'watchlist' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">MOVIE &amp; SERIES WATCHLIST</span>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 4, marginBottom: 14 }}>Cozy nights in</h2>
          <form onSubmit={addWatch} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <input className="input-glass" style={{ flex: '1 1 200px' }} placeholder="Movie or series title..." value={watchTitle} onChange={(e) => setWatchTitle(e.target.value)} />
            <select className="input-glass" value={watchType} onChange={(e) => setWatchType(e.target.value)}>
              <option value="Movie" style={{ color: '#111' }}>Movie</option>
              <option value="Series" style={{ color: '#111' }}>Series</option>
            </select>
            <button type="submit" className="pill-btn pill-btn-primary"><Plus size={14} /> Add</button>
          </form>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {watchlist.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Nothing on your watchlist yet.</p>
            ) : (
              watchlist.map((w) => (
                <div key={w.id} style={{ padding: 13, borderRadius: 12, background: 'rgba(0,0,0,0.16)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>{w.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{w.type}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      onClick={() => cycleWatchStatus(w.id)}
                      style={{ fontSize: 10.5, padding: '4px 9px', borderRadius: 999, background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {w.status}
                    </button>
                    <button onClick={() => removeFromList('watchlist', w.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 7. PLAYLIST CORNER */}
      {section === 'playlist' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">PLAYLIST CORNER</span>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 4, marginBottom: 14 }}>Your soundtrack &amp; comfort songs</h2>
          <form onSubmit={addPlaylist} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <input className="input-glass" style={{ flex: '1 1 180px' }} placeholder="Playlist or song name..." value={playTitle} onChange={(e) => setPlayTitle(e.target.value)} />
            <input className="input-glass" style={{ flex: '1 1 130px' }} placeholder="Vibe (e.g. Rainy morning)" value={playVibe} onChange={(e) => setPlayVibe(e.target.value)} />
            <input className="input-glass" style={{ flex: '1 1 160px' }} placeholder="Link (optional)" value={playUrl} onChange={(e) => setPlayUrl(e.target.value)} />
            <button type="submit" className="pill-btn pill-btn-primary"><Plus size={14} /> Save</button>
          </form>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 10 }}>
            {playlists.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Add your favorite playlists or comfort tracks.</p>
            ) : (
              playlists.map((p) => (
                <div key={p.id} style={{ padding: 14, borderRadius: 12, background: 'rgba(0,0,0,0.16)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{p.title}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.vibe}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }} title="Open link">
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <button onClick={() => removeFromList('playlists', p.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 8. DREAM TRAVEL LIST */}
      {section === 'travel' && (
        <div className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">DREAM TRAVEL LIST</span>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 4, marginBottom: 14 }}>Places calling your name</h2>
          <form onSubmit={addTravel} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <input className="input-glass" style={{ flex: '1 1 180px' }} placeholder="City or country..." value={travelPlace} onChange={(e) => setTravelPlace(e.target.value)} />
            <input className="input-glass" style={{ flex: '1 1 160px' }} placeholder="Best season or vibe..." value={travelNote} onChange={(e) => setTravelNote(e.target.value)} />
            <button type="submit" className="pill-btn pill-btn-primary"><Plus size={14} /> Add place</button>
          </form>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {dreamTravel.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Where do you dream of going next?</p>
            ) : (
              dreamTravel.map((t) => (
                <div key={t.id} style={{ padding: 14, borderRadius: 12, background: 'rgba(0,0,0,0.16)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t.place}</div>
                    {t.note && <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{t.note}</div>}
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button
                      onClick={() => cycleTravelStatus(t.id)}
                      style={{ fontSize: 10.5, padding: '4px 9px', borderRadius: 999, background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {t.status}
                    </button>
                    <button onClick={() => removeFromList('dreamTravel', t.id)} style={{ color: 'var(--text-muted)' }}><Trash2 size={13} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
