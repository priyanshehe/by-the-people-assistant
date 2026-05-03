import React from 'react';
import { Calendar, UserPlus, CheckSquare } from 'lucide-react';

const QuickButtons = ({ onActionClick, t }) => {
  const actions = [
    {
      id: 'timeline',
      title: t.timeline,
      desc: t.timelineDesc || 'Important dates & deadlines',
      icon: <Calendar size={22} />
    },
    {
      id: 'register',
      title: t.register,
      desc: t.registerDesc || 'Voter ID application process',
      icon: <UserPlus size={22} />
    },
    {
      id: 'vote',
      title: t.vote,
      desc: t.voteDesc || 'EVM & VVPAT guide',
      icon: <CheckSquare size={22} />
    }
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        flexWrap: "wrap",
        marginTop: "10px"
      }}
    >
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => onActionClick(action.title)}
          style={{
            flex: "1",
            minWidth: "200px",
            background: "#ffffff",
            border: "2px solid #e5e7eb",
            borderRadius: "12px",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "8px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.border = "2px solid #16a34a";
            e.currentTarget.style.background = "#f0fdf4";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.border = "2px solid #e5e7eb";
            e.currentTarget.style.background = "#ffffff";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          {/* ICON */}
          <div style={{ color: "#16a34a" }}>
            {action.icon}
          </div>

          {/* TITLE */}
          <h4
            style={{
              fontWeight: "600",
              fontSize: "15px",
              color: "#1f2937"
            }}
          >
            {action.title}
          </h4>

          {/* DESC */}
          <span
            style={{
              fontSize: "12px",
              color: "#6b7280"
            }}
          >
            {action.desc}
          </span>
        </button>
      ))}
    </div>
  );
};

export default QuickButtons;