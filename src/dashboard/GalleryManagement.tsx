import { useEffect, useState } from 'react';
import { Plus, Trash2, Image as ImageIcon, X } from 'lucide-react';
import { galleryService, notificationService } from '@/services';
import { GalleryItem } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Field, Input, Select } from '@/components/ui/Form';
import { Badge } from '@/components/ui/Badge';
import { fileToDataUrl } from '@/utils';

const CATEGORIES = ['Karate', 'Yoga', 'Events', 'Training', 'Kids', 'Tournament'];

export function GalleryManagement() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [preview, setPreview] = useState<GalleryItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const load = () => setItems(galleryService.getAll());
  useEffect(() => { load(); }, []);

  const handleAdd = (data: { url: string; category: string; caption: string }) => {
    galleryService.add(data);
    notificationService.add(`New gallery image added: ${data.caption}`, 'gallery');
    setModalOpen(false);
    load();
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this image?')) {
      galleryService.remove(id);
      load();
    }
  };

  const filtered = categoryFilter === 'all' ? items : items.filter((i) => i.category === categoryFilter);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Gallery Management</h1>
          <p className="text-sm text-gray-400 mt-1">{items.length} images in gallery</p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Image</Button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setCategoryFilter('all')} className={`px-3 py-1.5 text-sm rounded-lg transition-all ${categoryFilter === 'all' ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold'}`}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCategoryFilter(c)} className={`px-3 py-1.5 text-sm rounded-lg transition-all ${categoryFilter === c ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold'}`}>{c}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="text-center py-16">
          <ImageIcon className="text-gray-600 mx-auto mb-3" size={48} />
          <p className="text-gray-500 mb-4">No images in the gallery yet.</p>
          <Button size="sm" onClick={() => setModalOpen(true)}><Plus size={16} /> Upload First Image</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div key={item.id} className="glass-card rounded-xl overflow-hidden group relative">
              <img src={item.url} alt={item.caption} className="w-full h-40 object-cover cursor-pointer" onClick={() => setPreview(item)} />
              <div className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="gold">{item.category}</Badge>
                  <button onClick={() => handleDelete(item.id)} className="p-1 rounded text-gray-400 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                </div>
                <p className="text-xs text-gray-400 truncate">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && <AddImageModal onClose={() => setModalOpen(false)} onAdd={handleAdd} />}
      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm" onClick={() => setPreview(null)}>
          <button className="absolute top-4 right-4 text-gray-400 hover:text-gold p-2" onClick={() => setPreview(null)}><X size={28} /></button>
          <img src={preview.url} alt={preview.caption} className="max-w-full max-h-[85vh] rounded-xl border border-gold/20" />
        </div>
      )}
    </div>
  );
}

function AddImageModal({ onClose, onAdd }: { onClose: () => void; onAdd: (d: any) => void }) {
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Karate');
  const [caption, setCaption] = useState('');

  const handleFile = async (file: File) => {
    const dataUrl = await fileToDataUrl(file);
    setUrl(dataUrl);
  };

  return (
    <Modal open onClose={onClose} title="Add Gallery Image" size="md">
      <form onSubmit={(e) => { e.preventDefault(); if (url) onAdd({ url, category, caption }); }} className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          {url ? (
            <div className="relative">
              <img src={url} alt="" className="w-full h-48 object-cover rounded-xl border border-gold/20" />
              <button type="button" onClick={() => setUrl('')} className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/80 text-white hover:text-red-400"><X size={16} /></button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-dashed border-gold/20 hover:border-gold/40 cursor-pointer transition-all">
              <ImageIcon className="text-gray-500" size={32} />
              <span className="text-sm text-gray-400">Click to upload image</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
            </label>
          )}
        </div>
        <Field label="Category">
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </Field>
        <Field label="Caption"><Input required value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Brief description..." /></Field>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={!url}>Add Image</Button>
        </div>
      </form>
    </Modal>
  );
}
