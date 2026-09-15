import React, { useEffect, useState } from 'react';
import { Users2, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { createGuide, deleteGuide, subscribeToGuideContacts, subscribeToGuides, updateGuide } from '../../lib/adminData';
import type { Guide, GuideContact } from '../../types';

const emptyForm = { name: '', phone: '', email: '' };

const AdminGuidesPage: React.FC = () => {
  const [guides, setGuides] = useState<Guide[]>([]);
  // Contacts live in a separate admin-only collection (see adminData.ts) and
  // are joined back onto each guide by document id.
  const [contacts, setContacts] = useState<Record<string, GuideContact>>({});
  const [form, setForm] = useState(emptyForm);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const unsubs = [subscribeToGuides(setGuides), subscribeToGuideContacts(setContacts)];
    return () => unsubs.forEach((u) => u());
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!(form.name.trim() && form.phone.trim() && form.email.trim())) return;
    setCreating(true);
    try {
      await createGuide(form);
      setForm(emptyForm);
    } catch (err) {
      console.error('Failed to add guide', err);
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (guide: Guide) => {
    setEditingId(guide.id);
    const contact = contacts[guide.id];
    setEditForm({ name: guide.name, phone: contact?.phone ?? '', email: contact?.email ?? '' });
  };

  const handleUpdate = async (id: string) => {
    if (!(editForm.name.trim() && editForm.phone.trim() && editForm.email.trim())) return;
    setBusyId(id);
    try {
      await updateGuide(id, editForm);
      setEditingId(null);
    } catch (err) {
      console.error('Failed to update guide', err);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this guide? This cannot be undone.')) return;
    setBusyId(id);
    try {
      await deleteGuide(id);
    } catch (err) {
      console.error('Failed to remove guide', err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div id="admin-guides-page" className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <Users2 className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Safaris</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Guides</h1>
        </div>
      </div>

      <p className="text-xs text-soft-beige/60 font-light leading-relaxed max-w-2xl -mt-6">
        Guides you can attach to a safari. Guide <strong className="font-bold text-soft-beige/80">names</strong> are
        public - travelers pick their preferred guide when booking - but phone and email stay admin-only.
      </p>

      <form id="guide-create-form" onSubmit={handleCreate} className="bg-forest border border-muted-green rounded-none p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="guide-name-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Name</label>
          <input id="guide-name-input" type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Didier Bizimungu" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="guide-phone-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Phone</label>
          <input id="guide-phone-input" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+250 78 000 0000" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="guide-email-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Email</label>
          <div className="flex gap-2">
            <input id="guide-email-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="didier@zera.org" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none flex-1 min-w-0" required />
            <button id="guide-create-btn" type="submit" disabled={creating} className="px-4 py-3 bg-terracotta hover:bg-terracotta/90 text-soft-beige rounded-none disabled:opacity-50 shrink-0" aria-label="Add guide">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>

      <div className="bg-forest border border-muted-green rounded-none overflow-hidden">
        {guides.length === 0 ? (
          <div className="text-xs text-soft-beige/50 font-light py-16 text-center">No guides added yet.</div>
        ) : (
          <ul className="divide-y divide-muted-green/30">
            {guides.map((g) => (
              <li id={`guide-row-${g.id}`} key={g.id} className="p-5">
                {editingId === g.id ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                    <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" />
                    <input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" />
                    <div className="flex gap-2">
                      <input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none flex-1 min-w-0" />
                      <button type="button" disabled={busyId === g.id} onClick={() => handleUpdate(g.id)} className="p-2.5 border border-sage text-sage hover:bg-sage/10 disabled:opacity-50" aria-label="Save"><Check className="w-4 h-4" /></button>
                      <button type="button" onClick={() => setEditingId(null)} className="p-2.5 border border-muted-green text-soft-beige/70 hover:border-sand" aria-label="Cancel"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-sm font-bold text-soft-beige">{g.name}</p>
                      <p className="text-xs text-soft-beige/60 mt-0.5">
                        {contacts[g.id]
                          ? <>{contacts[g.id].phone} &middot; <a href={`mailto:${contacts[g.id].email}`} className="text-sand hover:text-soft-beige">{contacts[g.id].email}</a></>
                          : <span className="italic">No contact details saved</span>}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button type="button" onClick={() => startEdit(g)} className="p-2 border border-muted-green text-soft-beige/70 hover:border-sand hover:text-sand transition-colors" aria-label="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                      <button type="button" disabled={busyId === g.id} onClick={() => handleDelete(g.id)} className="p-2 border border-muted-green text-soft-beige/70 hover:border-terracotta hover:text-terracotta transition-colors disabled:opacity-50" aria-label="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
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

export default AdminGuidesPage;
