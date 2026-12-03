import { useEffect, useState } from 'react';
import { Save, Settings, Image as ImageIcon, Star, Trash2, Plus } from 'lucide-react';
import { cmsService, programService, testimonialService, notificationService } from '@/services';
import { CMSContent, Program, Testimonial } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Form';
import { Tabs, Tab } from '@/components/ui/Tabs';

export function CMSManagement() {
  const [tab, setTab] = useState<'content' | 'programs' | 'testimonials'>('content');
  const [cms, setCms] = useState<CMSContent | null>(null);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setCms(cmsService.get());
    setPrograms(programService.getAll());
    setTestimonials(testimonialService.getAll());
  }, []);

  const showSaved = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };

  const handleSaveContent = () => {
    if (cms) { cmsService.save(cms); notificationService.add('Website content updated', 'gallery'); showSaved(); }
  };

  const updateProgram = (id: string, patch: Partial<Program>) => {
    const updated = programs.map((p) => p.id === id ? { ...p, ...patch } : p);
    setPrograms(updated);
    programService.save(updated);
  };

  const handleSaveTestimonial = (t: Omit<Testimonial, 'id'>) => {
    testimonialService.add(t);
    setTestimonials(testimonialService.getAll());
    notificationService.add('New testimonial added', 'gallery');
  };

  const handleDeleteTestimonial = (id: string) => {
    testimonialService.remove(id);
    setTestimonials(testimonialService.getAll());
  };

  if (!cms) return null;

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Content Management</h1>
        <p className="text-sm text-gray-400 mt-1">Manage website content — changes reflect instantly on public pages</p>
      </div>

      <Tabs className="mb-6">
        <Tab active={tab === 'content'} onClick={() => setTab('content')}>Page Content</Tab>
        <Tab active={tab === 'programs'} onClick={() => setTab('programs')}>Programs</Tab>
        <Tab active={tab === 'testimonials'} onClick={() => setTab('testimonials')}>Testimonials</Tab>
      </Tabs>

      {saved && <div className="glass-card rounded-xl p-3 mb-4 border border-green-800/40 bg-green-900/20 text-sm text-green-300 text-center animate-slide-up">Changes saved successfully!</div>}

      {tab === 'content' && (
        <div className="flex flex-col gap-4">
          <Card>
            <h3 className="font-semibold text-gold-light mb-4">Home Page Hero</h3>
            <div className="flex flex-col gap-4">
              <Field label="Hero Title"><Input value={cms.heroTitle} onChange={(e) => setCms({ ...cms, heroTitle: e.target.value })} /></Field>
              <Field label="Hero Subtitle"><Textarea value={cms.heroSubtitle} onChange={(e) => setCms({ ...cms, heroSubtitle: e.target.value })} /></Field>
            </div>
          </Card>
          <Card>
            <h3 className="font-semibold text-gold-light mb-4">About Page</h3>
            <div className="flex flex-col gap-4">
              <Field label="History"><Textarea value={cms.aboutHistory} onChange={(e) => setCms({ ...cms, aboutHistory: e.target.value })} className="min-h-[100px]" /></Field>
              <Field label="Mission"><Textarea value={cms.aboutMission} onChange={(e) => setCms({ ...cms, aboutMission: e.target.value })} /></Field>
              <Field label="Vision"><Textarea value={cms.aboutVision} onChange={(e) => setCms({ ...cms, aboutVision: e.target.value })} /></Field>
              <Field label="Philosophy"><Textarea value={cms.aboutPhilosophy} onChange={(e) => setCms({ ...cms, aboutPhilosophy: e.target.value })} /></Field>
            </div>
          </Card>
          <Card>
            <h3 className="font-semibold text-gold-light mb-4">Contact Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Phone"><Input value={cms.contactPhone} onChange={(e) => setCms({ ...cms, contactPhone: e.target.value })} /></Field>
              <Field label="Email"><Input value={cms.contactEmail} onChange={(e) => setCms({ ...cms, contactEmail: e.target.value })} /></Field>
              <Field label="Address" className="sm:col-span-2"><Textarea value={cms.contactAddress} onChange={(e) => setCms({ ...cms, contactAddress: e.target.value })} /></Field>
            </div>
          </Card>
          <div className="flex justify-end"><Button onClick={handleSaveContent}><Save size={16} /> Save All Changes</Button></div>
        </div>
      )}

      {tab === 'programs' && (
        <div className="flex flex-col gap-4">
          {programs.map((p) => (
            <Card key={p.id}>
              <h3 className="font-semibold text-gold-light mb-3">{p.title}</h3>
              <div className="flex flex-col gap-3">
                <Field label="Description"><Textarea value={p.description} onChange={(e) => updateProgram(p.id, { description: e.target.value })} className="min-h-[80px]" /></Field>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Age Groups"><Input value={p.ageGroups} onChange={(e) => updateProgram(p.id, { ageGroups: e.target.value })} /></Field>
                  <Field label="Benefits (comma separated)"><Input value={p.benefits.join(', ')} onChange={(e) => updateProgram(p.id, { benefits: e.target.value.split(',').map((s) => s.trim()) })} /></Field>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'testimonials' && (
        <div className="flex flex-col gap-4">
          <Card>
            <h3 className="font-semibold text-gold-light mb-3">Add Testimonial</h3>
            <AddTestimonialForm onAdd={handleSaveTestimonial} />
          </Card>
          <div className="grid sm:grid-cols-2 gap-4">
            {testimonials.map((t) => (
              <Card key={t.id}>
                <div className="flex items-start justify-between mb-2">
                  <div><div className="font-medium text-white">{t.name}</div><div className="text-xs text-gray-500">{t.role}</div></div>
                  <div className="flex items-center gap-2">
                    <div className="flex">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} className="text-gold fill-gold" />)}</div>
                    <button onClick={() => handleDeleteTestimonial(t.id)} className="p-1 rounded text-gray-400 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                  </div>
                </div>
                <p className="text-sm text-gray-400 italic">"{t.content}"</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AddTestimonialForm({ onAdd }: { onAdd: (t: Omit<Testimonial, 'id'>) => void }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);

  return (
    <form onSubmit={(e) => { e.preventDefault(); onAdd({ name, role, content, rating }); }} className="flex flex-col gap-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Name"><Input required value={name} onChange={(e) => setName(e.target.value)} /></Field>
        <Field label="Role"><Input required value={role} onChange={(e) => setRole(e.target.value)} placeholder="Parent, Student, etc." /></Field>
      </div>
      <Field label="Content"><Textarea required value={content} onChange={(e) => setContent(e.target.value)} /></Field>
      <Field label="Rating">
        <div className="flex gap-1">{[1,2,3,4,5].map((r) => (
          <button key={r} type="button" onClick={() => setRating(r)}><Star size={20} className={r <= rating ? 'text-gold fill-gold' : 'text-gray-600'} /></button>
        ))}</div>
      </Field>
      <Button type="submit" size="sm" className="w-fit"><Plus size={16} /> Add Testimonial</Button>
    </form>
  );
}
