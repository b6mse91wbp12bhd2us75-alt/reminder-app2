import React from 'react';
import { ReminderItem } from '../types/reminder';
import { getJapaneseDayOfWeek, getScheduleCategory } from '../utils/dateUtils';
import { Edit3, Check, Calendar, Bell, Repeat, FileText, RefreshCw, XCircle, Copy, Trash2, CheckCircle2 } from 'lucide-react';

interface ReminderCardProps {
  reminder?: ReminderItem;
  item?: ReminderItem;
  category?: 'past' | 'today' | 'future';
  onEdit: (reminder: ReminderItem) => void;
  onDuplicate?: (reminder: ReminderItem) => void;
  onComplete: (reminder: ReminderItem) => void;
  onPushToCalendar?: (reminder: ReminderItem) => void;
  onExportToCalendar?: (reminder: ReminderItem) => void;
  onUnlinkCalendar?: (reminder: ReminderItem) => void;
  onDelete?: (reminder: ReminderItem) => void;
  isPushingCalendar?: boolean;
  isPushing?: boolean;
  isSelectionMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (reminder: ReminderItem) => void;
}

export const ReminderCard: React.FC<ReminderCardProps> = ({
  reminder: propReminder,
  item: propItem,
  category: propCategory,
  onEdit,
  onDuplicate,
  onComplete,
  onPushToCalendar,
  onExportToCalendar,
  onUnlinkCalendar,
  onDelete,
  isPushingCalendar = false,
  isPushing = false,
  isSelectionMode = false,
  isSelected = false,
  onToggleSelect,
}) => {
  const reminder = propReminder || propItem;
  if (!reminder) return null;

  const category = propCategory || getScheduleCategory(reminder.target_time || '');
  const dayOfWeek = getJapaneseDayOfWeek(reminder.target_time || '');
  const handlePush = onPushToCalendar || onExportToCalendar;
  const isBusyPushing = isPushingCalendar || isPushing;

  // Time text color corresponding to Python app style
  const timeColorClass =
    category === 'past'
      ? 'text-red-300 bg-red-950/60 border-red-700/60'
      : category === 'today'
      ? 'text-amber-300 bg-amber-950/60 border-amber-700/60'
      : 'text-sky-300 bg-sky-950/60 border-sky-700/60';

  const isImportedFromCalendar =
    reminder.id.startsWith('gcal-') || reminder.id.startsWith('google-');

  return (
    <div
      onClick={() => {
        if (isSelectionMode && onToggleSelect) {
          onToggleSelect(reminder);
        }
      }}
      className={`bg-[#3a4a5e] border rounded-2xl p-3.5 sm:p-4 shadow-md transition-all ${
        isSelected
          ? 'border-blue-400 bg-[#354860] ring-2 ring-blue-400/50'
          : isImportedFromCalendar
          ? 'border-amber-600/60 bg-[#3a4552]'
          : 'border-gray-600/70 hover:border-blue-400/50'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Selection Checkbox (Active during selection mode) */}
        {isSelectionMode && (
          <div className="pt-1 shrink-0">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onToggleSelect && onToggleSelect(reminder)}
              className="w-5 h-5 rounded-md text-blue-600 focus:ring-blue-500 bg-gray-700 border-gray-400 cursor-pointer"
            />
          </div>
        )}

        {/* Left Information Section */}
        <div className="flex-1 min-w-0">
          {/* Time & Badges */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold border ${timeColorClass}`}
            >
              <span>⏰</span>
              <span>{reminder.target_time}</span>
              <span className="text-[11px] font-normal opacity-90">{dayOfWeek}</span>
            </span>

            {/* Google Calendar Status Badge */}
            {reminder.google_event_id ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-blue-900/70 text-blue-200 border border-blue-400/50">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>カレンダー登録済</span>
              </span>
            ) : null}

            {isImportedFromCalendar && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-900/60 text-amber-200 border border-amber-600/50">
                <span>自動取込</span>
              </span>
            )}

            {reminder.snoozed_until && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-purple-900/60 text-purple-200 border border-purple-500/50 animate-pulse">
                <span>💤 スヌーズ中</span>
              </span>
            )}
          </div>

          {/* Title - Large font for legibility */}
          <h4 className="text-base sm:text-lg font-bold text-white leading-snug break-words mb-1.5">
            {reminder.title}
          </h4>

          {/* Sub details: memo, repeat, notices */}
          <div className="space-y-1 text-xs text-gray-300">
            {reminder.memo && (
              <div className="flex items-start gap-1.5 text-gray-200 bg-black/15 p-2 rounded-lg">
                <FileText className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
                <span className="whitespace-pre-line leading-relaxed break-words">{reminder.memo}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-300 pt-0.5">
              <span className="inline-flex items-center gap-1">
                <Repeat className="w-3 h-3 text-gray-400" />
                <span>繰返: <strong className="text-gray-100">{reminder.repeat || 'なし'}</strong></span>
              </span>

              <span className="inline-flex items-center gap-1">
                <Bell className="w-3 h-3 text-gray-400" />
                <span>通知: <strong className="text-gray-100">{reminder.notices || 'なし'}</strong></span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Complete Button */}
        {!isSelectionMode && (
          <div className="flex flex-col gap-1.5 shrink-0 self-start">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onComplete(reminder);
              }}
              className="flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 active:scale-95 text-white text-xs font-bold transition shadow-sm cursor-pointer"
              title="予定を完了にする"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>完了</span>
            </button>
          </div>
        )}
      </div>

      {/* Card Action Bar: Edit / Duplicate / Delete */}
      {!isSelectionMode && (
        <div className="mt-3 pt-2.5 border-t border-gray-600/50 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(reminder);
            }}
            className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-[#2b6cb0] hover:bg-[#2c5282] active:scale-95 text-white text-xs font-bold transition shadow-xs cursor-pointer"
            title="予定を編集"
          >
            <Edit3 className="w-3.5 h-3.5 shrink-0" />
            <span>編集</span>
          </button>

          {onDuplicate ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDuplicate(reminder);
              }}
              className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-teal-700 hover:bg-teal-600 active:scale-95 text-white text-xs font-bold transition shadow-xs cursor-pointer"
              title="この予定を複製して新しい予定を作成"
            >
              <Copy className="w-3.5 h-3.5 shrink-0" />
              <span>複製</span>
            </button>
          ) : (
            <div />
          )}

          {onDelete ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(reminder);
              }}
              className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-red-900/80 hover:bg-red-700 active:scale-95 text-red-100 hover:text-white border border-red-700/60 text-xs font-bold transition shadow-xs cursor-pointer"
              title="この予定を削除"
            >
              <Trash2 className="w-3.5 h-3.5 shrink-0" />
              <span>削除</span>
            </button>
          ) : (
            <div />
          )}
        </div>
      )}

      {/* Selective Google Calendar Export Action Bar (Per-Card) */}
      {!isSelectionMode && handlePush && (
        <div className="mt-2.5 pt-2.5 border-t border-gray-600/40 flex flex-wrap items-center justify-between gap-2">
          {reminder.google_event_id ? (
            <div className="flex items-center gap-2 w-full justify-between">
              <div className="flex items-center gap-1.5 text-xs text-blue-300 font-medium">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                <span>Googleカレンダーに登録済み</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePush(reminder);
                  }}
                  disabled={isBusyPushing}
                  className="px-2.5 py-1 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-blue-200 border border-blue-500/50 text-[11px] font-bold transition cursor-pointer flex items-center gap-1 disabled:opacity-50"
                  title="Googleカレンダーの内容を再更新・再送信"
                >
                  <RefreshCw className={`w-3 h-3 ${isBusyPushing ? 'animate-spin' : ''}`} />
                  <span>{isBusyPushing ? '更新中...' : '再送信'}</span>
                </button>
                {onUnlinkCalendar && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUnlinkCalendar(reminder);
                    }}
                    className="p-1 rounded-lg text-gray-400 hover:text-red-300 hover:bg-gray-700 transition cursor-pointer"
                    title="カレンダー登録フラグを解除"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="w-full flex items-center justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePush(reminder);
                }}
                disabled={isBusyPushing}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-blue-700 to-sky-700 hover:from-blue-600 hover:to-sky-600 active:scale-95 text-white text-xs font-bold border border-blue-400/50 transition shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                title="スマホ本体のGoogleカレンダーにこの予定を送信して追加"
              >
                <Calendar className="w-4 h-4 text-blue-200" />
                <span>{isBusyPushing ? '送信中...' : '📅 Googleカレンダーに送る'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
