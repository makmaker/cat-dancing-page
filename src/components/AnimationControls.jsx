import { DANCES, SPEEDS } from '../hooks/useAnimation'

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="options">
        {options.map((o) => (
          <label key={o.id}>
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function AnimationControls({ playing, dance, speed, toggle, setDance, setSpeed }) {
  return (
    <section className="controls" aria-label="춤 조작">
      <button type="button" className="toggle" onClick={toggle}>
        {playing ? '멈추기' : '춤추기'}
      </button>
      <Choice legend="춤" name="dance" options={DANCES} value={dance} onChange={setDance} />
      <Choice legend="속도" name="speed" options={SPEEDS} value={speed} onChange={setSpeed} />
    </section>
  )
}
