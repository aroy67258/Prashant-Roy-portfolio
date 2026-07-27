import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Select';
import { Save, Palette, Moon, Sun, CheckCircle2 } from 'lucide-react';

export const AdminThemeSettings = () => {
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const [accentColor, setAccentColor] = useState('#C8A46B');
  const [borderRadius, setBorderRadius] = useState('12px');

  const handleSave = (e) => {
    e.preventDefault();
    addToast('Theme preferences saved!', 'success');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">Theme Settings CMS Module</h1>
        <p className="text-xs text-neutral-400">Configure studio accent palette, theme default mode, and UI corner radiuses.</p>
      </div>

      <form onSubmit={handleSave} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
        {/* Active Theme Preview Mode */}
        <div className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-800 rounded-xl">
          <div className="flex items-center gap-3">
            <Palette className="w-5 h-5 text-amber-400" />
            <div>
              <h4 className="text-xs font-semibold text-neutral-100 font-sans">Active Site Theme</h4>
              <p className="text-[10px] text-neutral-400 font-mono">Current mode: {theme.toUpperCase()}</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-100" />}
            <span>Toggle Live Theme</span>
          </Button>
        </div>

        {/* Accent Color Picker */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-neutral-300 font-sans uppercase tracking-wider">
            Studio Accent Color Palette
          </label>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Warm Luxury Gold', hex: '#C8A46B' },
              { label: 'Architect Slate Blue', hex: '#3B82F6' },
              { label: 'Regenerative Emerald', hex: '#10B981' },
              { label: 'Bronze Amber', hex: '#F59E0B' }
            ].map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => setAccentColor(c.hex)}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all ${
                  accentColor === c.hex
                    ? 'border-amber-400 bg-amber-500/10 font-bold'
                    : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <div className="w-6 h-6 rounded-full border border-neutral-700" style={{ backgroundColor: c.hex }} />
                <span className="text-[10px] font-mono text-neutral-300">{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        <Select
          label="Default UI Corner Radius"
          value={borderRadius}
          onChange={(e) => setBorderRadius(e.target.value)}
          options={[
            { label: '12px Rounded Corners (Luxury Minimal Standard)', value: '12px' },
            { label: '8px Subtle Corners', value: '8px' },
            { label: '16px Rounded Cards', value: '16px' }
          ]}
        />

        <div className="pt-2 flex justify-end">
          <Button type="submit" variant="primary" size="sm">
            <Save className="w-4 h-4" />
            <span>Save Theme Settings</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
