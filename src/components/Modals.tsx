import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface ProfileModalProps {
  open: boolean;
  initialName: string;
  initialBackground: string;
  initialTargetRole: string;
  initialStartDate: string;
  onSave: (data: {
    studentName: string;
    studentBackground: string;
    targetRole: string;
    startDate: string;
  }) => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  open,
  initialName,
  initialBackground,
  initialTargetRole,
  initialStartDate,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(initialName);
  const [background, setBackground] = useState(initialBackground);
  const [targetRole, setTargetRole] = useState(initialTargetRole);
  const [startDate, setStartDate] = useState(initialStartDate);

  useEffect(() => {
    if (open) {
      setName(initialName);
      setBackground(initialBackground);
      setTargetRole(initialTargetRole);
      setStartDate(initialStartDate);
    }
  }, [open, initialName, initialBackground, initialTargetRole, initialStartDate]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      studentName: name.trim(),
      studentBackground: background.trim() || 'Non-Technical → Technical',
      targetRole: targetRole.trim() || 'AI Automation Specialist',
      startDate,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
      <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B2E] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 id="profile-modal-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Student Profile
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="student-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Student Name or Cohort
            </label>
            <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              required
            />
          </div>

          <div>
            <label htmlFor="student-bg" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Current Background → Goal
            </label>
            <input
              id="student-bg"
              type="text"
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              placeholder="e.g., Marketing → AI Automation"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label htmlFor="target-role" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Target Role
            </label>
            <input
              id="target-role"
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g., AI Automation Specialist"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label htmlFor="start-date" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              30-Day Sprint Start Date
            </label>
            <input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 font-mono"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ConfirmResetModalProps {
  open: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmResetModal: React.FC<ConfirmResetModalProps> = ({ open, onConfirm, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4" role="dialog" aria-modal="true" aria-labelledby="reset-modal-title">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B2E] p-6 shadow-xl">
        <h3 id="reset-modal-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Reset all tracker data?
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          This clears all checked lessons, daily logs, notes, glossary progress, and portfolio checklists saved in this browser. Consider exporting a JSON backup first.
        </p>
        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="rounded-lg bg-rose-600 hover:bg-rose-700 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            Reset Everything
          </button>
        </div>
      </div>
    </div>
  );
};
