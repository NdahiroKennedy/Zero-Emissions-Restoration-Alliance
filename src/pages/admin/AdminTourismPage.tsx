import React, { useEffect, useState } from 'react';
import { Map as MapIcon, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import {
  createTourismPackage,
  deleteTourismPackage,
  subscribeToGuides,
  subscribeToTourismPackages,
  updateTourismPackage,
  type TourismPackageInput,
} from '../../lib/adminData';
import type { Guide, TourismPackage } from '../../types';

const inputClass =
  'px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none';
const labelClass = 'text-[10px] font-bold uppercase tracking-wider text-sage';

// The form edits highlights as one-per-line text; Firestore stores them as an array.
type FormState = Omit<TourismPackageInput, 'highlights' | 'imageUrl'> & { highlightsText: string; imageUrl: string };

const emptyForm: FormState = {
  title: '',
  location: '',
  duration: '',
  price: 0,
  maxTravelers: 8,
  description: '',
  highlightsText: '',
  imageUrl: '',
  guideId: null,
  guideName: null,
};

const toInput = (f: FormState): TourismPackageInput => ({
  title: f.title.trim(),
  location: f.location.trim(),
  duration: f.duration.trim(),
  price: f.price,
  maxTravelers: f.maxTravelers,
  description: f.description.trim(),
  highlights: f.highlightsText.split('\n').map((h) => h.trim()).filter(Boolean),
  imageUrl: f.imageUrl.trim() || null,
  guideId: f.guideId,
  guideName: f.guideName,
});

const fromPackage = (p: TourismPackage): FormState => ({
  title: p.title,
  location: p.location,
  duration: p.duration,
  price: p.price,
  maxTravelers: p.maxTravelers,
  description: p.description,
  highlightsText: p.highlights.join('\n'),
  imageUrl: p.imageUrl ?? '',
  guideId: p.guideId,
  guideName: p.guideName,
});

const isValid = (f: FormState) =>
  Boolean(f.title.trim() && f.duration.trim() && f.description.trim() && f.price > 0 && f.maxTravelers >= 1);

const PackageFields: React.FC<{ form: FormState; setForm: (f: FormState) => void; guides: Guide[]; idPrefix: string }> = ({ form, setForm, guides, idPrefix }) => (
  <>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-title`} className={labelClass}>Package Name</label>
        <input id={`${idPrefix}-title`} type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Volcanoes & Village Homestay" className={inputClass} required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-location`} className={labelClass}>Location</label>
        <input id={`${idPrefix}-location`} type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Musanze, Rwanda" className={inputClass} />
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-duration`} className={labelClass}>Duration</label>
        <input id={`${idPrefix}-duration`} type="text" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="4 Days / 3 Nights" className={inputClass} required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-price`} className={labelClass}>Price per traveler (USD)</label>
        <input id={`${idPrefix}-price`} type="number" min="1" value={form.price || ''} onChange={(e) => setForm({ ...form, price: Math.max(0, Number(e.target.value) || 0) })} placeholder="650" className={inputClass} required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-max`} className={labelClass}>Max travelers</label>
        <input id={`${idPrefix}-max`} type="number" min="1" value={form.maxTravelers || ''} onChange={(e) => setForm({ ...form, maxTravelers: Math.max(0, Math.floor(Number(e.target.value)) || 0) })} placeholder="8" className={inputClass} required />
      </div>
    </div>
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`${idPrefix}-description`} className={labelClass}>Description</label>
      <textarea id={`${idPrefix}-description`} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="E-bike the Congo-Nile trail, weave with the Impoza cooperative, and sleep in solar-powered homestays." className={`${inputClass} leading-relaxed`} required />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-highlights`} className={labelClass}>Highlights (one per line)</label>
        <textarea id={`${idPrefix}-highlights`} rows={3} value={form.highlightsText} onChange={(e) => setForm({ ...form, highlightsText: e.target.value })} placeholder={'Guided gorilla-habitat walk\nCooperative weaving class\nTree planting at a coffee plot'} className={`${inputClass} leading-relaxed`} />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-image`} className={labelClass}>Image URL (optional)</label>
          <input id={`${idPrefix}-image`} type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-guide`} className={labelClass}>Lead Guide</label>
          <select
            id={`${idPrefix}-guide`}
            value={form.guideId ?? ''}
            onChange={(e) => {
              const guide = guides.find((g) => g.id === e.target.value);
              setForm({ ...form, guideId: guide?.id ?? null, guideName: guide?.name ?? null });
            }}
            className={inputClass}
          >
            <option value="">-- No guide assigned --</option>
            {guides.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  </>
);

const AdminTourismPage: React.FC = () => {
  const [packages, setPackages] = useState<TourismPackage[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<FormState>(emptyForm);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubs = [subscribeToTourismPackages(setPackages), subscribeToGuides(setGuides)];
    return () => unsubs.forEach((u) => u());
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid(form)) return;
    setError('');
    setCreating(true);
    try {
      await createTourismPackage(toInput(form));
      setForm(emptyForm);
    } catch (err) {
      console.error('Failed to add tourism package', err);
      setError('Could not save the package. Check that the Firestore rules for tourismPackages are deployed.');
    } finally {
      setCreating(false);
    }
  };

  const handleUpdate = async (id: string) => {
    if (!isValid(editForm)) return;
    setBusyId(id);
    try {
      await updateTourismPackage(id, toInput(editForm));
      setEditingId(null);
    } catch (err) {
      console.error('Failed to update tourism package', err);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this package? It will disappear from the public Tourism page immediately. Existing bookings are kept.')) return;
    setBusyId(id);
    try {
      await deleteTourismPackage(id);
    } catch (err) {
      console.error('Failed to remove tourism package', err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div id="admin-tourism-page" className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <MapIcon className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Tourism</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Tourism Packages</h1>
        </div>
      </div>

      <p className="text-xs text-soft-beige/60 font-light leading-relaxed max-w-2xl -mt-6">
        Packages listed on the public Tourism page. Bookings for them arrive in the Bookings tab alongside safari requests.
      </p>

      <form id="tourism-package-create-form" onSubmit={handleCreate} className="bg-forest border border-muted-green rounded-none p-6 flex flex-col gap-4">
        <span className="text-[10px] uppercase tracking-widest text-sage font-bold">Add a Package</span>
        <PackageFields form={form} setForm={setForm} guides={guides} idPrefix="package-create" />
        {error && <p className="text-xs text-terracotta leading-relaxed">{error}</p>}
        <button id="tourism-package-create-btn" type="submit" disabled={creating} className="self-start px-5 py-3 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
          <Plus className="w-4 h-4" /> {creating ? 'Adding...' : 'Add Package'}
        </button>
      </form>

      <div className="bg-forest border border-muted-green rounded-none overflow-hidden">
        {packages.length === 0 ? (
          <div className="text-xs text-soft-beige/50 font-light py-16 text-center">No packages published yet - add one above.</div>
        ) : (
          <ul className="divide-y divide-muted-green/30">
            {packages.map((p) => (
              <li id={`tourism-package-row-${p.id}`} key={p.id} className="p-5">
                {editingId === p.id ? (
                  <div className="flex flex-col gap-4">
                    <PackageFields form={editForm} setForm={setEditForm} guides={guides} idPrefix={`package-edit-${p.id}`} />
                    <div className="flex gap-2 self-end">
                      <button type="button" disabled={busyId === p.id} onClick={() => handleUpdate(p.id)} className="p-2.5 border border-sage text-sage hover:bg-sage/10 disabled:opacity-50" aria-label="Save"><Check className="w-4 h-4" /></button>
                      <button type="button" onClick={() => setEditingId(null)} className="p-2.5 border border-muted-green text-soft-beige/70 hover:border-sand" aria-label="Cancel"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-soft-beige">{p.title}</p>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-sage bg-charcoal-dark border border-muted-green px-2 py-0.5">{p.duration}</span>
                        {p.location && <span className="text-[9px] uppercase font-bold tracking-widest text-sage bg-charcoal-dark border border-muted-green px-2 py-0.5">{p.location}</span>}
                      </div>
                      <p className="text-xs text-soft-beige/65 leading-relaxed mt-1.5 max-w-xl">{p.description}</p>
                      <p className="text-[11px] text-soft-beige/50 mt-1.5">
                        Up to {p.maxTravelers} travelers · Guide: {p.guideName ?? 'Unassigned'} · {p.highlights.length} highlight{p.highlights.length === 1 ? '' : 's'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-bold text-sand font-mono">${p.price}</span>
                      <button type="button" onClick={() => { setEditingId(p.id); setEditForm(fromPackage(p)); }} className="p-2 border border-muted-green text-soft-beige/70 hover:border-sand hover:text-sand transition-colors" aria-label="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                      <button type="button" disabled={busyId === p.id} onClick={() => handleDelete(p.id)} className="p-2 border border-muted-green text-soft-beige/70 hover:border-terracotta hover:text-terracotta transition-colors disabled:opacity-50" aria-label="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AdminTourismPage;
