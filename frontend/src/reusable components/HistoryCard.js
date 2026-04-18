import React from "react";

export default function HistoryCard({
  title = "Title",
  description = ".",
  onButtonClick,
  status = "info",
  pillText = "Tip",
  pillVariant = "info",
}) {
  const statusClassMap = {
    success: "success-dot",
    info: "info-dot",
    stress: "stress-dot",
    fatigue: "fatigue-dot",
  };

  return (
    <>
      <div onClick={onButtonClick} className="history-item" role="button" tabIndex={0}>
        <div className={`history-dot ${statusClassMap[status] || ""}`} />

        <div className="history-text">
          <div className="history-title">{title}</div>
          <div className="history-sub">{description}</div>
        </div>

        <span className={`pill pill-${pillVariant}`}>{pillText}</span>
      </div>

      <style>
        {`
          .history-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            border-radius: 14px;
            background: var(--color-bg-app);
            border: 1px solid var(--color-border-soft);
            margin-top: 10px;
            cursor: pointer;
          }

          .history-dot {
            width: 10px;
            height: 10px;
            border-radius: 999px;
          }

          .stress-dot { background: var(--color-status-stress); }
          .fatigue-dot { background: var(--color-status-fatigue); }
          .success-dot { background: var(--color-status-success); }
          .info-dot { background: var(--color-status-info); }

          .history-text { flex: 1; }

          .history-title {
            font-size: 13px;
            font-weight: 500;
            color: var(--color-text-main);
          }

          .history-sub {
            font-size: 12px;
            color: var(--color-text-muted);
            margin-top: 3px;
          }
        `}
      </style>
    </>
  );
}
