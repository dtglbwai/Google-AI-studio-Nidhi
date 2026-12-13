import React from 'react';
import { XIcon, UserCircleIcon } from './icons';
import type { TeamMember } from '../types';
import { useTranslation } from '../hooks/useTranslation';

interface TeamMemberDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: TeamMember | null;
}

const StatusBadge: React.FC<{ status: TeamMember['status'] }> = ({ status }) => {
  const { t } = useTranslation();
  const statusStyles: Record<TeamMember['status'], string> = {
    'available': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'on_leave': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    'working': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  };
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}>
      {t(`status.${status}`)}
    </span>
  );
};

export const TeamMemberDetailModal: React.FC<TeamMemberDetailModalProps> = ({ isOpen, onClose, member }) => {
  if (!isOpen || !member) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface rounded-2xl shadow-2xl w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-border-primary">
          <h2 className="text-lg font-semibold text-text-primary">Team Member Details</h2>
          <button onClick={onClose} className="p-1 text-text-secondary hover:text-text-primary hover:bg-hover-subtle rounded-full" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
        </header>

        <div className="p-6">
          <div className="flex flex-col items-center text-center">
            <UserCircleIcon className="w-24 h-24 text-text-secondary mb-4" />
            <h3 className="text-xl font-bold text-text-primary">{member.name}</h3>
            <p className="text-text-secondary">{member.role}</p>
            <div className="mt-4">
              <StatusBadge status={member.status} />
            </div>
          </div>
          <div className="mt-6 border-t border-border-primary pt-4 space-y-3 text-sm">
             <div className="flex justify-between">
                <span className="text-text-secondary">Email</span>
                <span className="font-medium text-text-primary">{member.email}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-text-secondary">Join Date</span>
                <span className="font-medium text-text-primary">{member.joinDate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};