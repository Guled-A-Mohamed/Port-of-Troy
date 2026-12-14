import "./utilityBar.css";

// Reusable bar: `start` holds left content, `end` holds right-aligned controls
export default function UtilityBar({ start = null, end = null, label = "Utility" }) {
  return (
    // role + aria-label make this a named landmark for screen readers (WCAG 1.3.1)
    <div className="utility-bar" role="region" aria-label={label}>
      <div className="utility-bar__inner">
        <div className="utility-bar__start">{start}</div>
        <div className="utility-bar__end">{end}</div>
      </div>
    </div>
  );
}