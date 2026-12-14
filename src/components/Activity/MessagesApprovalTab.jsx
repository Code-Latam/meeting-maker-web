import React, { useState, useEffect, useCallback, useRef } from 'react';
import { pendingMessagesService } from '../../services/pendingMessages';
import { useUIStore } from '../../store';
import { LoadingSpinner } from '../Common/LoadingSpinner';
import { MessageList } from './MessageList';

const POLL_INTERVAL_MS = 15000;

function ChannelBadge({ channel }) {
  const isLinkedin = channel === 'linkedin';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
        isLinkedin ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
      }`}
    >
      {isLinkedin ? '🔗 LinkedIn' : '📧 Email'}
    </span>
  );
}

function KindBadge({ kind }) {
  const isTemplate = kind === 'template';
  return (
    <span
      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${
        isTemplate ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
      }`}
    >
      {isTemplate ? 'Template' : 'AI'}
    </span>
  );
}

export function MessagesApprovalTab() {
  const { showToast } = useUIStore();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all | linkedin | email
  const [busyId, setBusyId] = useState(null);
  const [editing, setEditing] = useState(null); // { id, text }
  const [selected, setSelected] = useState(null); // message object for detail view
  const pollRef = useRef(null);

  const load = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      const channel = filter === 'all' ? undefined : filter;
      const result = await pendingMessagesService.list({ channel });
      if (result.success) {
        setMessages(result.messages || []);
      } else if (!silent) {
        showToast(result.error, 'error');
      }
      if (!silent) setLoading(false);
    },
    [filter, showToast]
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    pollRef.current = setInterval(() => load(true), POLL_INTERVAL_MS);
    return () => clearInterval(pollRef.current);
  }, [load]);

  const handleApprove = async (msg) => {
    setBusyId(msg.id);
    const result = await pendingMessagesService.approve(msg.id);
    setBusyId(null);
    if (result.success) {
      showToast('Message approved and sent', 'success');
      setSelected(null);
      setEditing(null);
      load(true);
    } else if (result.status === 409 || result.status === 410) {
      showToast(result.error, 'error');
      setSelected(null);
      load(true);
    } else {
      showToast(result.error, 'error');
    }
  };

  const handleEditApprove = async (msg, editedText) => {
    setBusyId(msg.id);
    const result = await pendingMessagesService.approve(msg.id, editedText);
    setBusyId(null);
    if (result.success) {
      showToast('Edited message approved and sent', 'success');
      setSelected(null);
      setEditing(null);
      load(true);
    } else {
      showToast(result.error, 'error');
    }
  };

  const handleReject = async (msg) => {
    setBusyId(msg.id);
    const result = await pendingMessagesService.reject(msg.id);
    setBusyId(null);
    if (result.success) {
      showToast('Message rejected — the agent will generate a new one later', 'success');
      setSelected(null);
      setEditing(null);
      load(true);
    } else {
      showToast(result.error, 'error');
    }
  };

  if (selected) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => { setSelected(null); setEditing(null); }}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          ← Back to approval list
        </button>

        {/* Prospect header */}
        <div className="card p-4">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <div className="font-semibold text-gray-900">{selected.person?.name}</div>
              <div className="text-sm text-gray-500">
                {[selected.person?.title, selected.person?.companyName].filter(Boolean).join(' · ')}
              </div>
              {selected.person?.linkedinUrl && (
                <a
                  href={selected.person.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary-600 hover:underline"
                >
                  View LinkedIn profile ↗
                </a>
              )}
            </div>
            <div className="flex items-center gap-2">
              <ChannelBadge channel={selected.channel} />
              <KindBadge kind={selected.kind} />
            </div>
          </div>
          {selected.agent && (
            <div className="text-xs text-gray-400 mt-2">Agent: {selected.agent.name}</div>
          )}
        </div>

        {/* Pending message card */}
        <div className="card p-4 border-l-4 border-l-primary-500">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Message awaiting approval
          </div>
          {selected.channel === 'email' && selected.subject && (
            <div className="text-sm font-semibold text-gray-800 mb-2">
              Subject: {selected.subject}
            </div>
          )}
          {editing?.id === selected.id ? (
            <div className="space-y-2">
              <textarea
                value={editing.text}
                onChange={(e) => setEditing({ id: editing.id, text: e.target.value })}
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditApprove(selected, editing.text)}
                  disabled={busyId === selected.id || !editing.text.trim()}
                  className="btn-primary text-sm disabled:opacity-50"
                >
                  {busyId === selected.id ? 'Sending…' : 'Approve & send edited'}
                </button>
                <button
                  onClick={() => setEditing(null)}
                  className="btn-secondary text-sm"
                >
                  Cancel edit
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-800 whitespace-pre-wrap">{selected.text}</p>
              <div className="flex gap-2 mt-4 flex-wrap">
                <button
                  onClick={() => handleApprove(selected)}
                  disabled={busyId === selected.id}
                  className="btn-primary text-sm disabled:opacity-50"
                >
                  {busyId === selected.id ? 'Sending…' : 'Approve & send'}
                </button>
                <button
                  onClick={() => setEditing({ id: selected.id, text: selected.text })}
                  disabled={busyId === selected.id}
                  className="btn-secondary text-sm disabled:opacity-50"
                >
                  Edit & approve
                </button>
                <button
                  onClick={() => handleReject(selected)}
                  disabled={busyId === selected.id}
                  className="btn-danger text-sm disabled:opacity-50"
                >
                  Reject
                </button>
              </div>
            </>
          )}
        </div>

        {/* Conversation */}
        <div className="card p-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Conversation with {selected.person?.name}
          </div>
          <MessageList personId={selected.person?.id} initialChannel={selected.channel} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="flex gap-2">
        {[
          { key: 'all', label: 'All' },
          { key: 'linkedin', label: '🔗 LinkedIn' },
          { key: 'email', label: '📧 Email' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === f.key
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <LoadingSpinner />
        </div>
      ) : messages.length === 0 ? (
        <div className="card p-8 text-center text-gray-500 text-sm">
          No messages waiting for approval. 🎉
          <p className="text-xs text-gray-400 mt-1">
            Enable "Require approval before sending" on an agent's LinkedIn or Email tab to
            review its messages here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className="card p-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => setSelected(msg)}
                    className="text-left"
                  >
                    <div className="font-semibold text-gray-900 hover:text-primary-600">
                      {msg.person?.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {[msg.person?.title, msg.person?.companyName].filter(Boolean).join(' · ')}
                    </div>
                  </button>
                  {msg.channel === 'email' && msg.subject && (
                    <div className="text-xs font-medium text-gray-700 mt-1">
                      Subject: {msg.subject}
                    </div>
                  )}
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3 whitespace-pre-wrap">
                    {msg.text}
                  </p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <ChannelBadge channel={msg.channel} />
                    <KindBadge kind={msg.kind} />
                    <span className="text-[11px] text-gray-400">
                      {new Date(msg.createdAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </span>
                    {msg.agent && (
                      <span className="text-[11px] text-gray-400">· {msg.agent.name}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => handleApprove(msg)}
                    disabled={busyId === msg.id}
                    className="btn-primary text-xs disabled:opacity-50"
                  >
                    {busyId === msg.id ? 'Sending…' : 'Approve'}
                  </button>
                  <button
                    onClick={() => { setSelected(msg); setEditing({ id: msg.id, text: msg.text }); }}
                    disabled={busyId === msg.id}
                    className="btn-secondary text-xs disabled:opacity-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleReject(msg)}
                    disabled={busyId === msg.id}
                    className="btn-danger text-xs disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MessagesApprovalTab;