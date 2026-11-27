

const cx = (...a) => a.filter(Boolean).join(' ');

export function GlassCard({ className, children, ...rest }) {
  return <div className={cx('mgp-card', className)} {...rest}>{children}</div>;
}

export function GlassButton({ primary, className, children, ...rest }) {
  return <button type="button" className={cx('mgp-btn', primary && 'is-primary', className)} {...rest}>{children}</button>;
}

export function GlassInput({ label, value, onChange, ...rest }) {
  return (
    <label className="mgp-field">
      <span>{label}</span>
      <input className="mgp-input" value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
    </label>
  );
}

/** iOS-style switch. Fully keyboard accessible (role=switch, Space/Enter toggle). */
export function GlassSwitch({ label, help, checked, onChange }) {
  return (
    <div className="mgp-switchrow">
      <div><strong>{label}</strong>{help && <div style={{ color: 'var(--g-mut)', fontSize: 13 }}>{help}</div>}</div>
      <button type="button" role="switch" aria-checked={checked ? 'true' : 'false'} aria-label={label} className="mgp-switch" onClick={() => onChange(!checked)} />
    </div>
  );
}

export function GlassStage({ accent = 'aurora', children }) {
  return <div className="mgp mgp-auto mgp-stage" data-accent={accent}>{children}</div>;
}

export function Credit() {
  return <p className="mgp-credit">Created by <a href="https://www.facebook.com/share/1CJkZsQtna/" target="_blank" rel="noopener noreferrer">Dulal Das</a></p>;
}
