import React from 'react';

export default function ColorPicker({ colors, active, setActive }) {
  return (
    <div className="flex gap-3 mt-6">
      {colors.map(c => (
        <button
          key={c.label}
          onClick={() => setActive(c)}
          style={{ background: c.hex }}
          aria-label={c.label}
          className={`w-6 h-6 rounded-full transition-transform ${
            active.label === c.label ? 'ring-2 ring-white scale-125' : 'opacity-70 hover:opacity-100 hover:scale-110'
          }`}
        />
      ))}
    </div>
  );
}
