import React, { useEffect, useState } from 'react';
import { Sparkles, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { createProject, deleteProject, subscribeToProjects, updateProject, type ProjectInput } from '../../lib/adminData';
import { FOCUS_AREAS } from '../../data';
import type { FocusAreaId, Project } from '../../types';

const emptyForm: ProjectInput = { title: '', description: '', focusAreaId: FOCUS_AREAS[0].id };

const FocusAreaSelect: React.FC<{ id: string; value: FocusAreaId; onChange: (id: FocusAreaId) => void }> = ({ id, value, onChange }) => (
  <select
    id={id}
    value={value}
    onChange={(e) => onChange(e.target.value as FocusAreaId)}
    className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
  >
    {FOCUS_AREAS.map((area) => (
      <option key={area.id} value={area.id}>{area.title}</option>
    ))}
  </select>
);

const focusAreaTitle = (id: string) => FOCUS_AREAS.find((a) => a.id === id)?.title ?? id;

const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<ProjectInput>(emptyForm);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<ProjectInput>(emptyForm);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => subscribeToProjects(setProjects), []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!(form.title.trim() && form.description.trim())) return;
    setCreating(true);
    try {
      await createProject(form);
      setForm({ ...emptyForm, focusAreaId: form.focusAreaId });
    } catch (err) {
      console.error('Failed to add project', err);
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (p: Project) => {
    setEditingId(p.id);
    setEditForm({ title: p.title, description: p.description, focusAreaId: p.focusAreaId });
  };

  const handleUpdate = async (id: string) => {
    if (!(editForm.title.trim() && editForm.description.trim())) return;
    setBusyId(id);
    try {
      await updateProject(id, editForm);
      setEditingId(null);
    } catch (err) {
      console.error('Failed to update project', err);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this project? It will disappear from the Focus Area page immediately.')) return;
    setBusyId(id);
    try {
      await deleteProject(id);
    } catch (err) {
      console.error('Failed to remove project', err);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div id="admin-projects-page" className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Our Work</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Projects</h1>
        </div>
      </div>

      <p className="text-xs text-soft-beige/60 font-light leading-relaxed max-w-2xl -mt-6">
        Projects you add here appear under the matching Focus Area's "Active Projects" list on the public site, and
        signed-in visitors with notifications on are alerted about them from their profile.
      </p>

      <form id="project-create-form" onSubmit={handleCreate} className="bg-forest border border-muted-green rounded-none p-6 flex flex-col gap-4">
        <span className="text-[10px] uppercase tracking-widest text-sage font-bold">Add a Project</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="project-title-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Title</label>
            <input id="project-title-input" type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Lake Kivu Mangrove Nursery" className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="project-focus-select" className="text-[10px] font-bold uppercase tracking-wider text-sage">Focus Area</label>
            <FocusAreaSelect id="project-focus-select" value={form.focusAreaId} onChange={(focusAreaId) => setForm({ ...form, focusAreaId })} />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="project-description-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Description</label>
          <textarea id="project-description-input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="A short line describing what this project does." className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none leading-relaxed" required />
        </div>
        <button id="project-create-btn" type="submit" disabled={creating} className="self-start px-5 py-3 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
          <Plus className="w-4 h-4" /> {creating ? 'Adding...' : 'Add Project'}
        </button>
      </form>

      <div className="bg-forest border border-muted-green rounded-none overflow-hidden">
        {projects.length === 0 ? (
          <div className="text-xs text-soft-beige/50 font-light py-16 text-center">No admin-added projects yet.</div>
        ) : (
          <ul className="divide-y divide-muted-green/30">
            {projects.map((p) => (
              <li id={`project-row-${p.id}`} key={p.id} className="p-5">
                {editingId === p.id ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none" />
                      <FocusAreaSelect id={`project-edit-focus-${p.id}`} value={editForm.focusAreaId} onChange={(focusAreaId) => setEditForm({ ...editForm, focusAreaId })} />
                    </div>
                    <textarea rows={2} value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="px-3 py-2.5 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none leading-relaxed" />
                    <div className="flex gap-2 self-end">
                      <button type="button" disabled={busyId === p.id} onClick={() => handleUpdate(p.id)} className="p-2.5 border border-sage text-sage hover:bg-sage/10 disabled:opacity-50" aria-label="Save"><Check className="w-4 h-4" /></button>
                      <button type="button" onClick={() => setEditingId(null)} className="p-2.5 border border-muted-green text-soft-beige/70 hover:border-sand" aria-label="Cancel"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-sage bg-charcoal-dark border border-muted-green px-2 py-0.5">{focusAreaTitle(p.focusAreaId)}</span>
                      </div>
                      <p className="text-sm font-bold text-soft-beige mt-1.5">{p.title}</p>
                      <p className="text-xs text-soft-beige/65 leading-relaxed mt-1 max-w-xl">{p.description}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button type="button" onClick={() => startEdit(p)} className="p-2 border border-muted-green text-soft-beige/70 hover:border-sand hover:text-sand transition-colors" aria-label="Edit"><Pencil className="w-3.5 h-3.5" /></button>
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

export default AdminProjectsPage;
