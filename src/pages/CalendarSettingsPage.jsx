import React, { useEffect, useState } from 'react';
import { Calendar, RefreshCw, Copy, Trash2, ExternalLink, Check, AlertTriangle } from 'lucide-react';
import { calendarService } from '../services/calendar';
import { useUIStore } from '../store';

const BOOKING_BASE = import.meta.env.VITE_BOOKING_URL || 'https://www.meetingmaker.tech/book';

const WEEKDAYS = [
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday', label: 'Sunday' },
];

export function CalendarSettingsPage() {
  const { showToast } = useUIStore();
  const [connections, setConnections] = useState([]);
  const [scheduling, setScheduling] = useState(null);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(null);
  const [copied, setCopied] = useState(false);

  const load = async () => {
    setLoading(true);
    const [connRes, profileRes] = await Promise.all([
      calendarService.getConnections(),
      calendarService.getBookingProfile(),
    ]);
    if (connRes.success) setConnections(connRes.connections);
    if (profileRes.success) setScheduling(profileRes.scheduling);
    setLoading(false);

    // Handle OAuth callback query params (?connected=google | ?error=...)
    const params = new URLSearchParams(window.location.search);
    if (params.get('connected')) {
      showToast(`✅ Calendar connected`, 'success');
      window.history.replaceState({}, '', '/calendar');
    } else if (params.get('error')) {
      showToast(`Calendar connection failed: ${params.get('error')}`, 'error');
      window.history.replaceState({}, '', '/calendar');
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleConnect = async (provider) => {
    setConnecting(provider);
    const result = await calendarService.startOAuth(provider);
    setConnecting(null);
    if (result.success && result.url) {
      window.location.href = result.url;
    } else {
      showToast(result.error || 'Failed to start connection', 'error');
    }
  };

  const handleDisconnect = async (id) => {
    const result = await calendarService.disconnect(id);
    if (result.success) {
      showToast('Calendar disconnected', 'success');
      load();
    } else {
      showToast(result.error || 'Failed to disconnect', 'error');
    }
  };

  const handleRefreshCalendars = async (id) => {
    const result = await calendarService.refreshCalendars(id);
    if (result.success) {
      showToast('Calendars refreshed', 'success');
      setConnections((prev) => prev.map((c) => (c._id === id ? result.connection : c)));
    } else {
      showToast(result.error || 'Failed to refresh', 'error');
    }
  };

  const handleToggleCalendar = async (connectionId, calendarId, selected) => {
    const connection = connections.find((c) => c._id === connectionId);
    if (!connection) return;
    const selectedIds = connection.calendars
      .filter((c) => (c.providerCalendarId === calendarId ? selected : c.selected))
      .map((c) => c.providerCalendarId);
    const result = await calendarService.updateCalendars(connectionId, selectedIds);
    if (result.success) {
      setConnections((prev) => prev.map((c) => (c._id === connectionId ? result.connection : c)));
    } else {
      showToast(result.error || 'Failed to update calendars', 'error');
    }
  };

  const updateScheduling = async (patch) => {
    const result = await calendarService.updateBookingProfile(patch);
    if (result.success) {
      setScheduling(result.scheduling);
    } else {
      showToast(result.error || 'Failed to save', 'error');
    }
  };

  const handleRegenerateToken = async () => {
    const result = await calendarService.regenerateToken();
    if (result.success) {
      setScheduling(result.scheduling);
      showToast('Booking link regenerated', 'success');
    } else {
      showToast(result.error || 'Failed to regenerate link', 'error');
    }
  };

  const copyBookingLink = async () => {
    const link = bookingLink();
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      showToast('Booking link copied', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not copy link', 'error');
    }
  };

  const bookingLink = () => (scheduling?.bookingPageToken ? `${BOOKING_BASE}/${scheduling.bookingPageToken}` : null);
  const hasMeetingLocation = (scheduling?.meetingLocation || '').trim().length > 0;
  const hasSelectedCalendar = connections.some((c) => (c.calendars || []).some((cal) => cal.selected));
  const canGenerate = hasMeetingLocation && hasSelectedCalendar;

  if (loading) {
    return <div className="text-center py-16 text-gray-500">Loading…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Calendar className="text-primary-600" size={24} />
        <h2 className="text-xl font-semibold text-gray-800">Calendar &amp; Scheduling</h2>
      </div>

      {/* Connect providers */}
      <section className="card p-5">
        <h3 className="font-semibold text-gray-800 mb-1">Connect a calendar</h3>
        <p className="text-sm text-gray-500 mb-4">
          Connect Google Calendar or Microsoft 365 to let Meeting Maker show real availability and book meetings for you. No Cal.com account needed.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleConnect('google')}
            disabled={!!connecting}
            className="btn-secondary"
          >
            {connecting === 'google' ? 'Connecting…' : 'Connect Google Calendar'}
          </button>
          <button
            onClick={() => handleConnect('microsoft')}
            disabled={!!connecting}
            className="btn-secondary"
          >
            {connecting === 'microsoft' ? 'Connecting…' : 'Connect Microsoft 365'}
          </button>
        </div>
      </section>

      {/* Connected calendars */}
      {connections.length > 0 && (
        <section className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Connected accounts</h3>
          <div className="space-y-4">
            {connections.map((conn) => (
              <div key={conn._id} className={`border rounded-lg p-4 ${conn.status && conn.status !== 'active' ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-800 capitalize flex items-center gap-2">
                      {conn.provider}
                      {conn.status && conn.status !== 'active' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                          <AlertTriangle size={12} />
                          Reconnect required
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-gray-500">{conn.email}</p>
                    {conn.status && conn.status !== 'active' && (
                      <p className="text-xs text-red-600 mt-1">
                        This connection's access was revoked (for example, after a password change).
                        Please disconnect it and connect again to restore bookings.
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleRefreshCalendars(conn._id)}
                      className="p-2 text-gray-400 hover:text-gray-600"
                      title="Refresh calendars"
                    >
                      <RefreshCw size={16} />
                    </button>
                    <button
                      onClick={() => handleDisconnect(conn._id)}
                      className="p-2 text-gray-400 hover:text-red-500"
                      title="Disconnect"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Select calendars to include in availability
                  </p>
                  {(conn.calendars || []).map((cal) => (
                    <label key={cal.providerCalendarId} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={!!cal.selected}
                        onChange={(e) => handleToggleCalendar(conn._id, cal.providerCalendarId, e.target.checked)}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <span className={cal.canEdit ? 'text-gray-700' : 'text-gray-400'}>
                        {cal.name || cal.providerCalendarId}
                        {cal.primary ? ' (primary)' : ''}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Availability settings */}
      <section className="card p-5">
        <h3 className="font-semibold text-gray-800 mb-3">Availability</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slot duration (minutes)</label>
            <select
              value={scheduling?.slotDurationMinutes || 30}
              onChange={(e) => updateScheduling({ slotDurationMinutes: Number(e.target.value) })}
              className="input"
            >
              {[15, 30, 45, 60].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Buffer (minutes)</label>
            <input
              type="number"
              min="0"
              value={scheduling?.bufferMinutes ?? 15}
              onChange={(e) => updateScheduling({ bufferMinutes: Number(e.target.value) || 0 })}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min lead time (minutes)</label>
            <input
              type="number"
              min="0"
              value={scheduling?.minLeadTimeMinutes ?? 60}
              onChange={(e) => updateScheduling({ minLeadTimeMinutes: Number(e.target.value) || 0 })}
              className="input"
            />
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Meeting link / location (Zoom, Google Meet, phone, address…)
          </label>
          <input
            type="text"
            value={scheduling?.meetingLocation || ''}
            onChange={(e) => updateScheduling({ meetingLocation: e.target.value })}
            className="input"
            placeholder="https://zoom.us/j/…"
          />
          <p className="text-xs text-gray-500 mt-1">
            Included in the calendar invite and confirmation email for every booking.
          </p>
        </div>

        <p className="text-sm font-medium text-gray-700 mb-2">Working hours</p>
        <div className="space-y-2">
          {WEEKDAYS.map((day) => {
            const wh = scheduling?.workingHours?.[day.key] || { enabled: false, start: '09:00', end: '17:00' };
            return (
              <div key={day.key} className="flex items-center gap-3 text-sm">
                <label className="flex items-center gap-2 w-28">
                  <input
                    type="checkbox"
                    checked={!!wh.enabled}
                    onChange={(e) =>
                      updateScheduling({
                        workingHours: {
                          ...(scheduling?.workingHours || {}),
                          [day.key]: { ...wh, enabled: e.target.checked },
                        },
                      })
                    }
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700">{day.label}</span>
                </label>
                {wh.enabled && (
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={wh.start || '09:00'}
                      onChange={(e) =>
                        updateScheduling({
                          workingHours: {
                            ...(scheduling?.workingHours || {}),
                            [day.key]: { ...wh, start: e.target.value },
                          },
                        })
                      }
                      className="px-2 py-1 border border-gray-300 rounded-lg text-sm"
                    />
                    <span className="text-gray-400">–</span>
                    <input
                      type="time"
                      value={wh.end || '17:00'}
                      onChange={(e) =>
                        updateScheduling({
                          workingHours: {
                            ...(scheduling?.workingHours || {}),
                            [day.key]: { ...wh, end: e.target.value },
                          },
                        })
                      }
                      className="px-2 py-1 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Booking page */}
      <section className="card p-5">
        <h3 className="font-semibold text-gray-800 mb-1">Your booking page</h3>
        <p className="text-sm text-gray-500 mb-4">
          Your SDR/BDR agents will send this page to prospects who agree to meet. Prospects pick an available time from your connected calendars.
        </p>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notification email
          </label>
          <input
            type="email"
            value={scheduling?.notificationEmail || ''}
            onChange={(e) => updateScheduling({ notificationEmail: e.target.value })}
            className="input"
            placeholder="Leave blank to use your account email"
          />
          <p className="text-xs text-gray-500 mt-1">
            Where you'll be notified when a prospect books a meeting.
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Backup booking link (optional)
          </label>
          <input
            type="url"
            value={scheduling?.backupBookingUrl || ''}
            onChange={(e) => updateScheduling({ backupBookingUrl: e.target.value })}
            className="input"
            placeholder="https://calendly.com/you/30min"
          />
          <p className="text-xs text-gray-500 mt-1">
            If your calendar connection breaks, prospects are automatically sent to this link instead of a dead page (e.g. a Calendly or Microsoft booking page).
          </p>
        </div>

        {bookingLink() ? (
          <div className="flex items-center gap-2">
            <a
              href={bookingLink()}
              target="_blank"
              rel="noreferrer"
              className="flex-1 truncate text-sm text-primary-600 underline"
            >
              {bookingLink()}
            </a>
            <button onClick={copyBookingLink} className="btn-secondary" title="Copy link">
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <button
              onClick={handleRegenerateToken}
              disabled={!canGenerate}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              title={canGenerate ? 'Regenerate link' : 'Add a meeting link and connect a calendar first'}
            >
              <RefreshCw size={16} />
            </button>
            <a href={bookingLink()} target="_blank" rel="noreferrer" className="btn-secondary" title="Open">
              <ExternalLink size={16} />
            </a>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={handleRegenerateToken}
              disabled={!canGenerate}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Generate booking page
            </button>
            {canGenerate ? (
              <span className="text-sm text-gray-400">Generating a public link lets prospects book with you.</span>
            ) : !hasMeetingLocation ? (
              <span className="text-sm text-amber-600">Add a meeting link or location first.</span>
            ) : (
              <span className="text-sm text-amber-600">Connect a calendar and select at least one calendar first.</span>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
