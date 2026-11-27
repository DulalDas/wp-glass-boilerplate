import './styles/glass.css';
import apiFetch from '@wordpress/api-fetch';
import { render, useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { GlassStage, GlassCard, GlassButton, GlassInput, GlassSwitch, Credit } from './components';

const PATH = '/my-glass-plugin/v1/settings';

function App() {
  const [s, setS] = useState(null);
  const [msg, setMsg] = useState('');
  useEffect(() => { apiFetch({ path: PATH }).then(setS).catch((e) => setMsg(e.message)); }, []);
  const save = () => apiFetch({ path: PATH, method: 'POST', data: s })
    .then((r) => { setS(r); setMsg(__('Saved', 'my-glass-plugin')); setTimeout(() => setMsg(''), 1800); })
    .catch((e) => setMsg(e.message));
  if (!s) return <GlassStage><GlassCard>{msg || __('Loading…', 'my-glass-plugin')}</GlassCard></GlassStage>;
  const set = (k) => (v) => setS({ ...s, [k]: v });
  return (
    <GlassStage accent={s.accent}>
      <GlassCard>
        <h2 style={{ marginTop: 0 }}>My Glass Plugin</h2>
        <GlassSwitch label={__('Enabled', 'my-glass-plugin')} help={__('Example on/off setting.', 'my-glass-plugin')} checked={s.enabled} onChange={set('enabled')} />
        <GlassInput label={__('Greeting name', 'my-glass-plugin')} value={s.greeting_name} onChange={set('greeting_name')} />
        <label className="mgp-field"><span>{__('Accent', 'my-glass-plugin')}</span>
          <select className="mgp-input" value={s.accent} onChange={(e) => set('accent')(e.target.value)}>
            <option value="aurora">Aurora</option><option value="sunset">Sunset</option><option value="ocean">Ocean</option>
          </select>
        </label>
        <GlassButton primary onClick={save}>{__('Save changes', 'my-glass-plugin')}</GlassButton>
        <Credit />
      </GlassCard>
      {msg && <div className="mgp-toast" role="status">{msg}</div>}
    </GlassStage>
  );
}

render(<App />, document.getElementById('my-glass-plugin-root'));
