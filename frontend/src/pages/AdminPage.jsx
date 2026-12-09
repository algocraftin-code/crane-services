import React, { useCallback, useEffect, useState } from 'react';
import { Upload, RotateCcw, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import {
  DEFAULT_MEDIA_CONFIG,
  clearAllStoredCustomizations,
  compressImageFile,
} from '../config/imageConfig';
import { DEFAULT_BUSINESS_CONFIG } from '../config/businessConfig';
import { INITIAL_CRANES, INITIAL_SERVICES, GALLERY_PHOTOS } from '../data/initialData';
import {
  adminLogin,
  createCrane,
  deleteCraneById,
  fetchCranes,
  fetchQuotes,
  getAdminToken,
  setAdminToken,
  updateCraneImage,
  updateCraneStatus,
  updateQuoteStatus,
} from '../services/api';
import SmartImage from '../components/SmartImage';

export default function AdminPage({
  config,
  setConfig,
  cranes,
  setCranes,
  services,
  setServices,
  quotes,
  setQuotes,
  media,
  setMedia,
  gallery,
  setGallery,
  backendLive = false,
}) {
  const [isAuth, setIsAuth] = useState(() => Boolean(getAdminToken()));
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('QUOTES');
  const [notice, setNotice] = useState(null);

  const [newCrane, setNewCrane] = useState({
    modelName: '',
    type: 'HYDRA',
    capacity: '',
    boomLength: '',
    status: 'AVAILABLE',
    description: '',
    imageUrl: '',
  });

  const [newService, setNewService] = useState({
    title: '',
    badge: '',
    imageUrl: '/images/shed-erection-f15.jpg',
    description: '',
  });

  const [newGalleryItem, setNewGalleryItem] = useState({
    title: '',
    category: 'FARANA',
    location: '',
    tonnage: '',
    imageUrl: '',
  });

  const syncAdminData = useCallback(async () => {
    try {
      const [liveQuotes, liveCranes] = await Promise.all([fetchQuotes(), fetchCranes()]);
      if (Array.isArray(liveQuotes)) setQuotes(liveQuotes);
      if (Array.isArray(liveCranes) && liveCranes.length > 0) setCranes(liveCranes);
    } catch (err) {
      if (err?.message?.toLowerCase().includes('authentication')) {
        setAdminToken(null);
        setIsAuth(false);
      }
    }
  }, [setCranes, setQuotes]);

  useEffect(() => {
    if (isAuth) syncAdminData();
  }, [isAuth, syncAdminData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setError('');
    try {
      await adminLogin(user, pass);
      setIsAuth(true);
    } catch (err) {
      setError(err?.message || 'Invalid credentials');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    setIsAuth(false);
    setQuotes([]);
  };

  const handleUpload = async (file, onSuccess) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      onSuccess(dataUrl);
      setNotice('Image uploaded and applied across the website.');
    } catch (err) {
      setNotice(err.message || 'Image upload failed.');
    }
  };

  const handleAddCrane = async (e) => {
    e.preventDefault();
    if (!newCrane.modelName || !newCrane.capacity) return;

    const payload = {
      ...newCrane,
      imageUrl: newCrane.imageUrl.trim() || '/images/escorts-f15-fleet.jpg',
    };

    try {
      const saved = await createCrane(payload);
      setCranes((prev) => [saved, ...prev]);
      setNotice(`Added "${saved.modelName}" to fleet.`);
    } catch (err) {
      setNotice(err?.message || 'Unable to save crane to backend.');
      return;
    }

    setNewCrane({
      modelName: '',
      type: 'HYDRA',
      capacity: '',
      boomLength: '',
      status: 'AVAILABLE',
      description: '',
      imageUrl: '',
    });
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newService.title) return;
    setServices((prev) => [
      ...prev,
      {
        ...newService,
        id: Date.now(),
        badge: newService.badge || 'Custom Service',
        imageUrl: newService.imageUrl.trim() || '/images/shed-erection-f15.jpg',
      },
    ]);
    setNewService({
      title: '',
      badge: '',
      imageUrl: '/images/shed-erection-f15.jpg',
      description: '',
    });
    setNotice('Added new service to Services & Home page.');
  };

  const handleToggleCraneStatus = async (crane) => {
    const nextStatus = crane.status === 'AVAILABLE' ? 'ON_DUTY' : 'AVAILABLE';
    try {
      const updated = await updateCraneStatus(crane.id, nextStatus);
      setCranes((prev) =>
        prev.map((item) => (item.id === crane.id ? updated : item))
      );
    } catch (err) {
      setNotice(err?.message || 'Unable to update crane status.');
    }
  };

  const handleUpdateCraneImage = async (id, url) => {
    try {
      const updated = await updateCraneImage(id, url);
      setCranes((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
      setNotice('Crane photo saved to database.');
    } catch (err) {
      setNotice(err?.message || 'Unable to save crane photo.');
    }
  };

  const handleDeleteCrane = async (id) => {
    try {
      await deleteCraneById(id);
      setCranes((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setNotice(err?.message || 'Unable to delete crane.');
    }
  };

  const handleQuoteStatusChange = async (id, status) => {
    try {
      const updated = await updateQuoteStatus(id, status);
      setQuotes((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
    } catch (err) {
      setNotice(err?.message || 'Unable to update quote status.');
    }
  };

  const handleAddGalleryItem = (e) => {
    e.preventDefault();
    if (!newGalleryItem.title || !newGalleryItem.imageUrl) return;
    setGallery((prev) => [{ ...newGalleryItem, id: Date.now() }, ...prev]);
    setNewGalleryItem({
      title: '',
      category: 'FARANA',
      location: '',
      tonnage: '',
      imageUrl: '',
    });
    setNotice('Added new photo to Work Gallery & Home Marquee.');
  };

  const handleResetAll = () => {
    clearAllStoredCustomizations();
    setMedia(DEFAULT_MEDIA_CONFIG);
    setCranes(INITIAL_CRANES);
    setServices(INITIAL_SERVICES);
    setGallery(GALLERY_PHOTOS);
    setConfig(DEFAULT_BUSINESS_CONFIG);
    setNotice('Reset all custom images, services, and settings back to defaults.');
  };

  if (!isAuth) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 animate-fade-up">
        <div className="rounded-3xl border border-white/10 bg-[#111726] p-8 shadow-2xl">
          <h1 className="font-display text-3xl font-extrabold uppercase text-white">
            Admin Login
          </h1>
          <p className="mt-1 mb-6 text-xs text-slate-400">
            Sign in with your administrator credentials
          </p>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/15 p-3 text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Username"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={loggingIn}
              className="btn-shimmer w-full cursor-pointer rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3.5 text-sm font-extrabold uppercase text-slate-950 disabled:opacity-60"
            >
              {loggingIn ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-up">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase">
            <span
              className={`h-2 w-2 rounded-full ${
                backendLive ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            <span className={backendLive ? 'text-emerald-400' : 'text-amber-400'}>
              {backendLive ? 'Database Connected' : 'Local Mode'}
            </span>
          </div>
          <h1 className="font-display text-3xl font-extrabold uppercase text-white">
            Owner Admin &amp; Media Studio
          </h1>
          <p className="text-xs text-slate-400">
            Manage services, upload crane &amp; site photos, and handle customer quotes.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2 text-xs font-bold uppercase text-slate-300 hover:border-amber-400/50 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold uppercase text-white transition hover:bg-rose-600"
          >
            Logout
          </button>
        </div>
      </div>

      {notice && (
        <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-2.5 text-xs text-emerald-200">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="cursor-pointer">
            ✕
          </button>
        </div>
      )}

      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: 'MEDIA', label: 'Images & Media Studio' },
          { id: 'SERVICES', label: `Manage Services (${services.length})` },
          { id: 'FLEET', label: `Manage Cranes (${cranes.length})` },
          { id: 'QUOTES', label: `Quote Requests (${quotes.length})` },
          { id: 'SETTINGS', label: 'Business Info' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold uppercase transition ${
              tab === item.id
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'border border-white/10 bg-[#111726] text-slate-300 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'MEDIA' && (
        <div className="space-y-10">
          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold uppercase text-white">
                  Hero Banner Slideshow Photos
                </h2>
                <p className="text-xs text-slate-400">
                  Upload photos or edit URLs (`/images/filename.jpg`).
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setMedia((prev) => ({
                    ...prev,
                    heroSlides: [
                      ...prev.heroSlides,
                      {
                        id: `hero-${Date.now()}`,
                        label: `Slide ${prev.heroSlides.length + 1}`,
                        url: DEFAULT_MEDIA_CONFIG.fallbackCraneImage,
                      },
                    ],
                  }))
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold uppercase text-slate-950"
              >
                <Plus className="h-4 w-4" /> Add Hero Slide
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {media.heroSlides.map((slide, idx) => (
                <div
                  key={slide.id || idx}
                  className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/70 p-4"
                >
                  <div className="relative h-36 overflow-hidden rounded-xl bg-slate-900">
                    <SmartImage
                      src={slide.url}
                      alt={slide.label}
                      className="h-full w-full object-cover"
                    />
                    {media.heroSlides.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setMedia((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute right-2 top-2 cursor-pointer rounded-lg bg-rose-600/90 p-1.5 text-white hover:bg-rose-500"
                        title="Remove slide"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <input
                    value={slide.label}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMedia((prev) => ({
                        ...prev,
                        heroSlides: prev.heroSlides.map((s, i) =>
                          i === idx ? { ...s, label: val } : s
                        ),
                      }));
                    }}
                    placeholder="Slide Title"
                    className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white"
                  />

                  <input
                    value={slide.url}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMedia((prev) => ({
                        ...prev,
                        heroSlides: prev.heroSlides.map((s, i) =>
                          i === idx ? { ...s, url: val } : s
                        ),
                      }));
                    }}
                    placeholder="Image URL or /images/hero.jpg"
                    className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white"
                  />

                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-amber-400/40 bg-amber-400/10 py-2 text-xs font-bold uppercase text-amber-300 transition hover:bg-amber-400/20">
                    <Upload className="h-3.5 w-3.5" /> Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(e.target.files?.[0], (url) =>
                          setMedia((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s, i) =>
                              i === idx ? { ...s, url } : s
                            ),
                          }))
                        )
                      }
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#111726] p-6">
              <h2 className="font-display text-2xl font-extrabold uppercase text-white">
                About Us Featured Photo
              </h2>
              <div className="h-52 overflow-hidden rounded-xl bg-slate-900">
                <SmartImage
                  src={media.aboutImage}
                  alt="About Featured"
                  className="h-full w-full object-cover"
                />
              </div>
              <input
                value={media.aboutImage}
                onChange={(e) =>
                  setMedia((prev) => ({ ...prev, aboutImage: e.target.value }))
                }
                placeholder="Image URL or /images/about.jpg"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
              />
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold uppercase text-slate-950">
                <Upload className="h-4 w-4" /> Upload About Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUpload(e.target.files?.[0], (url) =>
                      setMedia((prev) => ({ ...prev, aboutImage: url }))
                    )
                  }
                />
              </label>
            </div>

            <form
              onSubmit={handleAddGalleryItem}
              className="space-y-4 rounded-2xl border border-white/10 bg-[#111726] p-6"
            >
              <h2 className="font-display text-2xl font-extrabold uppercase text-white">
                Add Photo to Work Gallery &amp; Marquee
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Project Title"
                  value={newGalleryItem.title}
                  onChange={(e) =>
                    setNewGalleryItem({ ...newGalleryItem, title: e.target.value })
                  }
                  className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
                />
                <input
                  required
                  placeholder="Site Location"
                  value={newGalleryItem.location}
                  onChange={(e) =>
                    setNewGalleryItem({ ...newGalleryItem, location: e.target.value })
                  }
                  className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={newGalleryItem.category}
                  onChange={(e) =>
                    setNewGalleryItem({ ...newGalleryItem, category: e.target.value })
                  }
                  className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
                >
                  <option value="HYDRA">HYDRA</option>
                  <option value="FARANA">FARANA</option>
                  <option value="HEAVY_LIFTING">HEAVY LIFTING</option>
                </select>
                <input
                  placeholder="Rig / Tonnage (e.g. Escorts F15)"
                  value={newGalleryItem.tonnage}
                  onChange={(e) =>
                    setNewGalleryItem({ ...newGalleryItem, tonnage: e.target.value })
                  }
                  className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
                />
              </div>
              <input
                required
                placeholder="Paste Image URL or Upload below"
                value={newGalleryItem.imageUrl}
                onChange={(e) =>
                  setNewGalleryItem({ ...newGalleryItem, imageUrl: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
              />
              <div className="flex gap-3">
                <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 py-2.5 text-xs font-bold uppercase text-amber-300 hover:bg-amber-400/20">
                  <Upload className="h-4 w-4" /> Choose File
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleUpload(e.target.files?.[0], (url) =>
                        setNewGalleryItem((prev) => ({ ...prev, imageUrl: url }))
                      )
                    }
                  />
                </label>
                <button
                  type="submit"
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold uppercase text-slate-950"
                >
                  <ImageIcon className="h-4 w-4" /> Publish Photo
                </button>
              </div>
            </form>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111726] p-6">
            <h3 className="font-display mb-4 text-xl font-extrabold uppercase text-white">
              Current Gallery Photos ({gallery.length})
            </h3>
            <div className="grid gap-4 sm:grid-cols-4 lg:grid-cols-8">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="relative overflow-hidden rounded-xl border border-white/10 bg-slate-950"
                >
                  <SmartImage
                    src={g.imageUrl}
                    alt={g.title}
                    className="h-24 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGallery((prev) => prev.filter((item) => item.id !== g.id))
                    }
                    className="absolute right-1.5 top-1.5 cursor-pointer rounded-md bg-rose-600/90 p-1 text-white"
                    title="Delete photo"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                  <div className="p-2">
                    <div className="truncate text-[11px] font-bold text-white">{g.title}</div>
                    <div className="truncate text-[10px] text-slate-400">{g.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'SERVICES' && (
        <div className="grid gap-8 lg:grid-cols-3">
          <form
            onSubmit={handleAddService}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#111726] p-6"
          >
            <h3 className="font-bold uppercase text-amber-400">+ Add New Service</h3>
            <input
              required
              placeholder="Service Title (e.g. Transformer Shifting)"
              value={newService.title}
              onChange={(e) => setNewService({ ...newService, title: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Badge (e.g. 20T Rigging)"
              value={newService.badge}
              onChange={(e) => setNewService({ ...newService, badge: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Image URL or /images/..."
              value={newService.imageUrl}
              onChange={(e) => setNewService({ ...newService, imageUrl: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
            />
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 py-2 text-xs font-bold uppercase text-amber-300">
              <Upload className="h-3.5 w-3.5" /> Upload Service Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleUpload(e.target.files?.[0], (url) =>
                    setNewService((prev) => ({ ...prev, imageUrl: url }))
                  )
                }
              />
            </label>
            <textarea
              required
              rows="3"
              placeholder="Service Description"
              value={newService.description}
              onChange={(e) => setNewService({ ...newService, description: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-xs font-extrabold uppercase text-slate-950"
            >
              + Add Service
            </button>
          </form>

          <div className="space-y-4 lg:col-span-2">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111726] p-4"
              >
                <div className="flex items-center gap-4">
                  <SmartImage
                    src={srv.imageUrl}
                    alt={srv.title}
                    className="h-16 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-xs font-bold text-amber-400">{srv.badge}</span>
                    <h4 className="font-bold text-white">{srv.title}</h4>
                    <label className="mt-1 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-amber-300 hover:underline">
                      <Upload className="h-3 w-3" /> Change Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUpload(e.target.files?.[0], (url) =>
                            setServices((prev) =>
                              prev.map((item) =>
                                item.id === srv.id ? { ...item, imageUrl: url } : item
                              )
                            )
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setServices((prev) => prev.filter((item) => item.id !== srv.id))
                  }
                  className="cursor-pointer rounded-lg border border-rose-600/40 bg-rose-600/20 px-3 py-1.5 text-xs font-semibold text-rose-300"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'QUOTES' && (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111726]">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-xs uppercase text-amber-400">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Service / Crane</th>
                <th className="p-4">Location &amp; Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Call</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {quotes.map((q) => (
                <tr key={q.id} className="hover:bg-white/5">
                  <td className="p-4">
                    <div className="font-bold text-white">{q.customerName}</div>
                    <div className="text-xs text-slate-400">{q.mobileNumber}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-amber-400">{q.craneType}</div>
                    <div className="text-xs text-slate-400">{q.rentalDuration}</div>
                  </td>
                  <td className="p-4">
                    <div>{q.projectLocation}</div>
                    <div className="text-xs text-slate-400">{q.requiredDate}</div>
                  </td>
                  <td className="p-4">
                    <select
                      value={q.status}
                      onChange={(e) => handleQuoteStatusChange(q.id, e.target.value)}
                      className="rounded-lg border border-white/10 bg-slate-950 px-2.5 py-1.5 text-xs font-bold text-amber-400"
                    >
                      <option value="NEW">NEW</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="QUOTED">QUOTED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <a
                      href={`tel:${q.mobileNumber}`}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      Call
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'FLEET' && (
        <div className="grid gap-8 lg:grid-cols-3">
          <form
            onSubmit={handleAddCrane}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#111726] p-6"
          >
            <h3 className="font-bold uppercase text-amber-400">Add Crane to Fleet</h3>
            <input
              required
              placeholder="Model Name (e.g. Escorts F15 4x4)"
              value={newCrane.modelName}
              onChange={(e) => setNewCrane({ ...newCrane, modelName: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <select
              value={newCrane.type}
              onChange={(e) => setNewCrane({ ...newCrane, type: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            >
              <option value="HYDRA">HYDRA</option>
              <option value="FARANA">FARANA</option>
            </select>
            <input
              required
              placeholder="Capacity (e.g. 14 Tons)"
              value={newCrane.capacity}
              onChange={(e) => setNewCrane({ ...newCrane, capacity: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Boom Length (e.g. 18.2m Telescopic)"
              value={newCrane.boomLength}
              onChange={(e) => setNewCrane({ ...newCrane, boomLength: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Image URL or /images/crane.jpg"
              value={newCrane.imageUrl}
              onChange={(e) => setNewCrane({ ...newCrane, imageUrl: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white"
            />
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 py-2 text-xs font-bold uppercase text-amber-300">
              <Upload className="h-3.5 w-3.5" /> Upload Crane Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleUpload(e.target.files?.[0], (url) =>
                    setNewCrane((prev) => ({ ...prev, imageUrl: url }))
                  )
                }
              />
            </label>
            <textarea
              placeholder="Specifications / Description"
              value={newCrane.description}
              onChange={(e) => setNewCrane({ ...newCrane, description: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-xs font-extrabold uppercase text-slate-950"
            >
              + Add Crane
            </button>
          </form>

          <div className="space-y-4 lg:col-span-2">
            {cranes.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111726] p-4"
              >
                <div className="flex items-center gap-4">
                  <SmartImage
                    src={c.imageUrl}
                    alt={c.modelName}
                    className="h-16 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-xs font-bold text-amber-400">
                      {c.type} • {c.capacity}
                    </span>
                    <h4 className="font-bold text-white">{c.modelName}</h4>
                    <label className="mt-1 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-amber-300 hover:underline">
                      <Upload className="h-3 w-3" /> Change Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUpload(e.target.files?.[0], (url) =>
                            handleUpdateCraneImage(c.id, url)
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleCraneStatus(c)}
                    className="cursor-pointer rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {c.status}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCrane(c.id)}
                    className="cursor-pointer rounded-lg border border-rose-600/40 bg-rose-600/20 px-3 py-1.5 text-xs text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'SETTINGS' && (
        <div className="max-w-2xl space-y-4 rounded-2xl border border-white/10 bg-[#111726] p-6">
          <h3 className="font-bold uppercase text-amber-400">
            Business Information (Updates Live Across Website)
          </h3>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Company Name</label>
            <input
              value={config.companyName}
              onChange={(e) => setConfig({ ...config, companyName: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Phone Number</label>
              <input
                value={config.phone}
                onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">WhatsApp Number</label>
              <input
                value={config.whatsapp}
                onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Email Address</label>
            <input
              value={config.email}
              onChange={(e) => setConfig({ ...config, email: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Business Address</label>
            <input
              value={config.address}
              onChange={(e) => setConfig({ ...config, address: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
