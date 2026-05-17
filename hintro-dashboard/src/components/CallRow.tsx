import React from 'react';
import { MessageSquare, MoreVertical } from 'lucide-react';
import './CallRow.css';

interface CallRowProps {
  initial: string;
  title: string;
  time: string;
  aiInteractions: number;
}

export const CallRow: React.FC<CallRowProps> = ({ initial, title, time, aiInteractions }) => {
  return (
    <div className="call-row">
      <div className="call-avatar">
        {initial}
      </div>
      <div className="call-info">
        <h4 className="call-title">{title}</h4>
        <div className="call-participants">
          <span className="participants-icon">👥</span>
        </div>
      </div>
      <div className="call-meta">
        {aiInteractions > 0 && (
          <div className="ai-badge">
            <MessageSquare size={14} />
            <span>{aiInteractions} AI Interactions</span>
          </div>
        )}
        <span className="call-time">{time}</span>
        <button className="call-more">
          <MoreVertical size={20} />
        </button>
      </div>
    </div>
  );
};
