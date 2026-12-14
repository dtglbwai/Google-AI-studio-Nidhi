import React, { useState, useEffect } from 'react';
import { XIcon, CheckCircleIcon } from './icons';

interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface StoredLeave {
  id: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  submittedAt: string;
}

const STORAGE_KEY = 'bharatcloud_leave_requests_v1';

export const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ isOpen, onClose }) => {
  const [leaveType, setLeaveType] = useState('Annual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<StoredLeave | null>(null);
  const [history, setHistory] = useState<StoredLeave[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    if (!isOpen) {
      setSubmittedRecord(null);
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      setError('Please select both start and end dates.');
      return;
    }
    if (endDate < startDate) {
      setError('End date cannot be earlier than start date.');
      return;
    }
    setError(null);
    const record: StoredLeave = {
      id: `LV-${Date.now().toString().slice(-5)}`,
      leaveType,
      startDate,
      endDate,
      reason: reason.trim() || 'No additional notes',
      submittedAt: new Date().toLocaleDateString(),
    };
    const next = [record, ...history];
    setHistory(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setSubmittedRecord(record);
    setLeaveType('Annual');
    setStartDate('');
    setEndDate('');
    setReason('');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-border-primary">
          <h2 className="text-lg font-semibold text-text-primary">Request Leave</h2>
          <button onClick={onClose} className="p-1 text-text-secondary hover:text-text-primary hover:bg-hover-subtle rounded-full" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
        </header>

        {submittedRecord ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircleIcon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-primary">Leave Request Logged ({submittedRecord.id})</h3>
              <p className="text-sm text-text-secondary mt-1">
                {submittedRecord.leaveType} leave from {submittedRecord.startDate} to {submittedRecord.endDate} has been saved.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setSubmittedRecord(null)} className="px-4 py-2 text-sm font-medium bg-app border border-border-secondary rounded-lg text-text-primary">
                New Request
              </button>
              <button onClick={onClose} className="px-5 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg">
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="leaveType" className="block text-sm font-medium text-text-secondary mb-1">Leave Type</label>
              <select id="leaveType" value={leaveType} onChange={(e) => setLeaveType(e.target.value)} className="input-field">
                <option>Annual</option>
                <option>Sick</option>
                <option>Unpaid</option>
                <option>Maternity</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-text-secondary mb-1">Start Date</label>
                <input type="date" id="startDate" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input-field" required />
              </div>
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-text-secondary mb-1">End Date</label>
                <input type="date" id="endDate" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input-field" required />
              </div>
            </div>
            <div>
              <label htmlFor="reason" className="block text-sm font-medium text-text-secondary mb-1">Reason (Optional)</label>
              <textarea id="reason" value={reason} onChange={(e) => setReason(e.target.value)} className="input-field" rows={3}></textarea>
            </div>
            {history.length > 0 && (
              <div className="pt-2 border-t border-border-primary">
                <p className="text-[11px] font-bold uppercase text-text-secondary mb-1.5">Recent Requests ({history.length})</p>
                <div className="space-y-1 max-h-24 overflow-y-auto text-xs text-text-secondary">
                  {history.slice(0, 3).map((h) => (
                    <div key={h.id} className="flex justify-between bg-app px-2.5 py-1.5 rounded-md">
                      <span>{h.leaveType} ({h.startDate} → {h.endDate})</span>
                      <span className="font-semibold text-accent">{h.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <footer className="flex justify-end space-x-3 pt-2">
              <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-secondary bg-hover-subtle hover:bg-border-primary rounded-lg">
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg"
              >
                Submit Request
              </button>
            </footer>
          </form>
        )}
      </div>
      <style>{`
        .input-field {
          width: 100%;
          background-color: var(--bg-app);
          border: 1px solid var(--border-secondary);
          color: var(--text-primary);
          border-radius: 0.5rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
        }
      `}</style>
    </div>
  );
};
