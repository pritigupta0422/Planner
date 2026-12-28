import React, { useState } from 'react';
import { ArrowUpRight, Check, FolderPlus, Plus, Trash2 } from 'lucide-react';

export default function TodoTab({
  data,
  onAddTodoItem,
  onToggleTodoItem,
  onDeleteTodoItem,
  onAddList,
  onMoveToToday,
}) {
  const [newListName, setNewListName] = useState('');
  const [itemInputs, setItemInputs] = useState({});

  const listNames = Object.keys(data.todoLists);

  const handleCreateList = (e) => {
    e.preventDefault();
    const name = newListName.trim();
    if (!name) return;
    onAddList(name);
    setNewListName('');
  };

  const handleAddItem = (listName, e) => {
    e.preventDefault();
    const text = (itemInputs[listName] || '').trim();
    if (!text) return;
    onAddTodoItem(listName, text);
    setItemInputs((prev) => ({ ...prev, [listName]: '' }));
  };

  return (
    <div className="fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
        <div>
          <span className="micro-label">PROJECT ME · TO-DO LISTS</span>
          <h1 className="serif" style={{ fontSize: 38, fontWeight: 500, marginTop: 4 }}>
            Give every thought <span className="serif-italic" style={{ color: 'var(--accent)' }}>a calm home</span>.
          </h1>
        </div>

        <form onSubmit={handleCreateList} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            className="input-glass"
            placeholder="New list name..."
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            style={{ width: 170, maxWidth: '100%' }}
          />
          <button type="submit" className="pill-btn pill-btn-ghost">
            <FolderPlus size={14} /> Add list
          </button>
        </form>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: 18,
        }}
      >
        {listNames.map((listName) => {
          const items = data.todoLists[listName] || [];
          const doneCount = items.filter((i) => i.done).length;
          return (
            <div key={listName} className="glass-card" style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 className="serif" style={{ fontSize: 24, fontWeight: 500 }}>{listName}</h2>
                <span className="micro-label">{doneCount}/{items.length}</span>
              </div>

              <form onSubmit={(e) => handleAddItem(listName, e)} style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input-glass"
                  style={{ flex: 1, padding: '8px 12px', fontSize: 12.5 }}
                  placeholder={`Add to ${listName}...`}
                  value={itemInputs[listName] || ''}
                  onChange={(e) => setItemInputs((prev) => ({ ...prev, [listName]: e.target.value }))}
                />
                <button type="submit" className="pill-btn pill-btn-ghost" style={{ padding: '8px 12px' }}>
                  <Plus size={14} />
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {items.length === 0 ? (
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', padding: '6px 0' }}>
                    Nothing waiting here yet.
                  </p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        padding: '9px 12px',
                        borderRadius: 12,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <button
                        onClick={() => onToggleTodoItem(listName, item.id)}
                        style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, textAlign: 'left' }}
                      >
                        <span className={`check-circle ${item.done ? 'checked' : ''}`}>
                          {item.done && <Check size={11} strokeWidth={3} />}
                        </span>
                        <span
                          style={{
                            fontSize: 13,
                            color: item.done ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: item.done ? 'line-through' : 'none',
                          }}
                        >
                          {item.title}
                        </span>
                      </button>

                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          onClick={() => onMoveToToday(listName, item)}
                          title="Send to Today"
                          style={{ color: 'var(--accent)', padding: 4 }}
                        >
                          <ArrowUpRight size={14} />
                        </button>
                        <button
                          onClick={() => onDeleteTodoItem(listName, item.id)}
                          title="Delete"
                          style={{ color: 'var(--text-muted)', padding: 4 }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
