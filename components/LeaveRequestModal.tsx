
import React, { useState } from 'react';
import { XIcon } from './icons';

interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ isOpen, onClose }) => {
  const [leaveType, setLeaveType] = useState('Annual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert(`Leave Request Submitted:\nType: ${leaveType}\nFrom: ${startDate}\nTo: ${endDate}\nReason: ${reason}`);
      onClose();
      // Reset form
      setLeaveType('Annual');
      setStartDate('');
      setEndDate('');
      setReason('');
    }, 1000);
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
        className="bg-surface rounded-2xl shadow-2xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-border-primary">
          <h2 className="text-lg font-semibold text-text-primary">Request Leave</h2>
          <button onClick={onClose} className="p-1 text-text-secondary hover:text-text-primary hover:bg-hover-subtle rounded-full" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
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
          <footer className="flex justify-end space-x-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-secondary bg-hover-subtle hover:bg-border-primary rounded-lg">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg disabled:bg-slate-400"
            >
              {isLoading ? 'Submitting...' : 'Submit Request'}
            </button>
          </footer>
        </form>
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
              transition: border-color 0.2s, box-shadow 0.2s;
          }
          .input-field:focus {
              outline: none;
              border-color: var(--accent);
              box-shadow: 0 0 0 2px var(--accent-light);
          }
          /* Fix for date input icon color in dark mode */
          .dark .input-field::-webkit-calendar-picker-indicator {
            filter: invert(1);
          }
      `}</style>
    </div>
  );
};
