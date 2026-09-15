import React, { useEffect, useState } from 'react';
import { Compass, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { createSafari, deleteSafari, subscribeToGuides, subscribeToSafaris, updateSafari, type SafariInput } from '../../lib/adminData';
import type { Guide, Safari } from '../../types';

const emptyForm: SafariInput = { title: '', description: '', duration: '', price: 0, guideId: null, guideName: null };

const GuideSelect: React.FC<{ guides: Guide[]; value: string | null; onChange: (guideId: string | null, guideName: string | null) => void; id: string }> = ({ guides, value, onChange, id }) => (
  <select
    id={id}
    value={value ?? ''}
    onChange={(e) => {
      const guide = guides.find((g) => g.id === e.target.value);
      onChange(guide?.id ?? null, guide?.name ?? null);
    }}
    className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
  >
    <option value="">-- No guide assigned --</option>
    {guides.map((g) => (
      <option key={g.id} value={g.id}>{g.name}</option>
    ))}
  </select>
);

const AdminSafarisPage: React.FC = () => {
  const [safaris, setSafaris] = useState<Safari[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [form, setForm] = useState<SafariInput>(emptyForm);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<SafariInput>(emptyForm);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const unsubs = [subscribeToSafaris(setSafaris), subscribeToGuides(setGuides)];
    return () => unsubs.forEach((u) => u());
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!(form.title.trim() && form.description.trim() && form.duration.trim() && form.price > 0)) return;
    setCreating(true);
    try {
      await createSafari(form);
      setForm(emptyForm);
    } catch (err) {
      console.error('Failed to add safari', err);
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (s: Safari) => {
    setEditingId(s.id);
    setEditForm({ title: s.title, description: s.description, duration: s.duration, price: s.price, guideId: s.guideId, guideName: s.guideName });
  };

  const handleUpdate = async (id: string) => {
    if (!(editForm.title.trim() && editForm.description.trim() && editForm.duration.trim() && editForm.price > 0)) return;
    setBusyId(id);
    try {
      await updateSafari(id, editForm);
      setEditingId(null);
    } catch (err) {
      console.error('Failed to update safari', err);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this safari? It will disappear from the public booking page immediately.')) return;
    setBusyId(id);
    try {
      await deleteSafari(id);
    } catch (err) {
      console.error('Failed to remove safari', err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div id="admin-safaris-page" className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <Compass className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Get Involved</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Safaris</h1>
        </div>
      </div>

      <p className="text-xs text-soft-beige/60 font-light leading-relaxed max-w-2xl -mt-6">
        These are the journeys travelers can reserve on the public "Book Safaris" tab. Add, edit, or remove them here -
        changes go live immediately.
      </p>

      <form id="safari-create-form" onSubmit={handleCreate} className="bg-forest border border-muted-green rounded-none p-6 flex flex-col gap-4">
        <span className="text-[10px] uppercase tracking-widest text-sage font-bold">Add a Safari</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="safari-title-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Name</label>
            <input id="safari-title-input" type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Congo-Nile Ridge Cycling Tour" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="safari-duration-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Duration</label>
            <input id="safari-duration-input" type="text" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="5 Days" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" required />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="safari-description-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Description</label>
          <textarea id="safari-description-input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="E-bike transport, local homestays" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none leading-relaxed" required />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="safari-price-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Cost (USD)</label>
            <input id="safari-price-input" type="number" min="1" value={form.price || ''} onChange={(e) => setForm({ ...form, price: Math.max(0, Number(e.target.value) || 0) })} placeholder="480" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="safari-guide-select" className="text-[10px] font-bold uppercase tracking-wider text-sage">Lead Guide</label>
            <GuideSelect id="safari-guide-select" guides={guides} value={form.guideId} onChange={(guideId, guideName) => setForm({ ...form, guideId, guideName })} />
          </div>
        </div>
        <button id="safari-create-btn" type="submit" disabled={creating} className="self-start px-5 py-3 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
          <Plus className="w-4 h-4" /> {creating ? 'Adding...' : 'Add Safari'}
        </button>
      </form>

      <div className="bg-forest border border-muted-green rounded-none overflow-hidden">
        {safaris.length === 0 ? (
          <div className="text-xs text-soft-beige/50 font-light py-16 text-center">No safaris published yet - add one above.</div>
        ) : (
          <ul className="divide-y divide-muted-green/30">
            {safaris.map((s) => (
              <li id={`safari-row-${s.id}`} key={s.id} className="p-5">
                {editingId === s.id ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" />
                      <input value={editForm.duration} onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" />
                    </div>
                    <textarea rows={2} value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none leading-relaxed" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input type="number" min="1" value={editForm.price || ''} onChange={(e) => setEditForm({ ...editForm, price: Math.max(0, Number(e.target.value) || 0) })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" />
                      <GuideSelect id={`safari-edit-guide-${s.id}`} guides={guides} value={editForm.guideId} onChange={(guideId, guideName) => setEditForm({ ...editForm, guideId, guideName })} />
                    </div>
                    <div className="flex gap-2 self-end">
                      <button type="button" disabled={busyId === s.id} onClick={() => handleUpdate(s.id)} className="p-2.5 border border-sage text-sage hover:bg-sage/10 disabled:opacity-50" aria-label="Save"><Check className="w-4 h-4" /></button>
                      <button type="button" onClick={() => setEditingId(null)} className="p-2.5 border border-muted-green text-soft-beige/70 hover:border-sand" aria-label="Cancel"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-soft-beige">{s.title}</p>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-sage bg-charcoal-dark border border-muted-green px-2 py-0.5">{s.duration}</span>
                      </div>
                      <p className="text-xs text-soft-beige/65 leading-relaxed mt-1.5 max-w-xl">{s.description}</p>
                      <p className="text-[11px] text-soft-beige/50 mt-1.5">Guide: {s.guideName ?? 'Unassigned'}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-bold text-sand font-mono">${s.price}</span>
                      <button type="button" onClick={() => startEdit(s)} className="p-2 border border-muted-green text-soft-beige/70 hover:border-sand hover:text-sand transition-colors" aria-label="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                      <button type="button" disabled={busyId === s.id} onClick={() => handleDelete(s.id)} className="p-2 border border-muted-green text-soft-beige/70 hover:border-terracotta hover:text-terracotta transition-colors disabled:opacity-50" aria-label="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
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

export default AdminSafarisPage;
