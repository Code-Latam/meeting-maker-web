import React, { useEffect, useState } from 'react';
import { CalendarCheck, Plus, X, Video } from 'lucide-react';
import { meetingsService } from '../services/meetings';
import { useAuthStore } from '../store';
import { useUIStore } from '../store';

const ASSISTANT_LABEL = {
  pending: 'Pending',
  scheduled: 'Scheduled',
  joining: 'Joining',
  recording: 'Recording',
  completed: 'Completed',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

const ASSISTANT_COLOR = {
  pending: 'bg-gray-100 text-gray-600',
  scheduled: 'bg-blue-100 text-blue-700',
  joining: 'bg-indigo-100 text-indigo-700',
  recording: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  cancelled: 'bg-gray-100 text-gray-500',
};

const emptyForm = () => ({
  title: '',
  prospectName: '',
  prospectEmail: '',
  startLocal: '',
  endLocal: '',
  meetingUrl: '',
  notes: '',
});

export function MeetingsPage() {
  const { client } = useAuthStore();
  const { showToast } = useUIStore();

  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(emptyForm());

  const load = async () => {
    setLoading(true);
    const result = await meetingsService.getMeetings();
    if (result.success) setMeetings(result.meetings);
    else showToast(result.error, 'error');
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const submit = async () => {
    if (!form.startLocal || !form.endLocal || !form.meetingUrl) {
      showToast('Date/time and meeting URL are required', 'error');
      return;
    }
    if (!form.prospectName && !form.prospectEmail) {
      showToast('Please enter the prospect name or email', 'error');
      return;
    }
    setSubmitting(true);
    const result = await meetingsService.createMeeting({
      title: form.title || `Meeting with ${form.prospectName || form.prospectEmail}`,
      startAt: new Date(form.startLocal).toISOString(),
      endAt: new Date(form.endLocal).toISOString(),
      timezone: client?.timezone || 'UTC',
      meetingUrl: form.meetingUrl,
      participants: [{ name: form.prospectName, email: form.prospectEmail, role: 'prospect' }],
      notes: form.notes,
    });
    setSubmitting(false);
    if (result.success) {
      showToast('Meeting registered', 'success');
      setShowForm(false);
      setForm(emptyForm());
      load();
    } else {
      showToast(result.error, 'error');
    }
  };

  const handleCancel = async (id) => {
    const result = await meetingsService.cancelMeeting(id);
    if (result.success) {
      showToast('Meeting cancelled', 'success');
      load();
    } else {
      showToast(result.error, 'error');
    }
  };

  const formatDate = (iso) => new Date(iso).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  const sourceLabel = (s) => (s === 'booking_page' ? 'Booking page' : s === 'external' ? 'External' : 'Integration');

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarCheck className="text-primary-600" size={24} />
          <h2 className="text-xl font-semibold text-gray-800">Meetings</h2>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus size={16} className="inline mr-1" />
          Register meeting
        </button>
      </div>

      {loading ? (
        <p className="text-center py-12 text-gray-500">Loading…</p>
      ) : meetings.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <div className="text-4xl mb-3">📅</div>
          <p className="text-gray-500">No confirmed meetings yet.</p>
          <p className="text-sm text-gray-400 mt-1">
            Register a meeting when a prospect shares their own scheduling link and you arrange a time manually.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {meetings.map((m) => (
            <div key={m.id} className="card p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-gray-900 truncate">{m.title}</h3>
                <span className={`px-2 py-0.5 text-xs rounded-full flex-shrink-0 ${ASSISTANT_COLOR[m.assistant?.status] || 'bg-gray-100 text-gray-500'}`}>
                  {ASSISTANT_LABEL[m.assistant?.status] || m.assistant?.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{formatDate(m.startAt)}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sourceLabel(m.bookingSource)}</p>
              {m.meetingUrl && (
                <a
                  href={m.meetingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary-600 hover:underline mt-2"
                >
                  <Video size={14} /> Join / open link
                </a>
              )}
              {m.assistant?.error && (
                <p className="text-xs text-red-500 mt-1">Assistant: {m.assistant.error}</p>
              )}
              <div className="mt-3 flex justify-end">
                {m.status !== 'cancelled' && m.status !== 'completed' && (
                  <button
                    onClick={() => handleCancel(m.id)}
                    className="text-xs text-gray-400 hover:text-red-500"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Register a meeting</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prospect name</label>
                <input value={form.prospectName} onChange={(e) => setField('prospectName', e.target.value)} className="input" placeholder="Jane Smith" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prospect email</label>
                <input value={form.prospectEmail} onChange={(e) => setField('prospectEmail', e.target.value)} className="input" placeholder="jane@company.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meeting URL *</label>
              <input value={form.meetingUrl} onChange={(e) => setField('meetingUrl', e.target.value)} className="input" placeholder="https://zoom.us/j/…" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start *</label>
                <input type="datetime-local" value={form.startLocal} onChange={(e) => setField('startLocal', e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End *</label>
                <input type="datetime-local" value={form.endLocal} onChange={(e) => setField('endLocal', e.target.value)} className="input" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title (optional)</label>
              <input value={form.title} onChange={(e) => setField('title', e.target.value)} className="input" placeholder="Discovery call" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
              <textarea value={form.notes} onChange={(e) => setField('notes', e.target.value)} rows={2} className="input resize-y" />
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={submit} disabled={submitting} className="flex-1 btn-primary">
                {submitting ? 'Saving…' : 'Register meeting'}
              </button>
              <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
