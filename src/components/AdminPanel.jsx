import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Plus, Trash2, RotateCcw, Image as ImageIcon, Type, Briefcase, GraduationCap, Code, Upload, Loader2, Sparkles } from 'lucide-react';
import { uploadToCloudinary } from '../utils/cloudinary';


export default function AdminPanel({ data, setData, onSave, onReset, onClose }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e, callback) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await uploadToCloudinary(file);
      callback(url);
      alert("Upload Successful!");
    } catch (err) {
      console.error("FULL UPLOAD ERROR:", err);
      alert("UPLOAD FAILED!\n\nPossible Reason: " + err.message + "\n\nPlease ensure you have an 'Unsigned' upload preset named 'ml_default' in your Cloudinary Settings.");
    } finally {
      setUploading(false);
    }

  };

  const updateField = (section, field, value) => {
    setData({ ...data, [section]: { ...data[section], [field]: value } });
  };

  const updateProfile = (field, value) => {
    setData({ ...data, profile: { ...data.profile, [field]: value } });
  };

  const updateContact = (field, value) => {
    setData({ ...data, contact: { ...data.contact, [field]: value } });
  };

  const addItem = (section) => {
    const newItem = section === 'projects' 
      ? { 
          id: String(data.projects.length + 1).padStart(2, '0'), 
          title: 'New Project', 
          slug: 'new-project',
          category: 'Category', 
          year: '2024', 
          image: '', 
          description: '', 
          tags: [], 
          isFeatured: false,
          clientName: '',
          completionDate: '',
          metrics: [{ label: 'Metric', value: 'Value' }],
          features: [],
          github: '#', 
          demo: '#', 
          size: 'medium' 
        }

      : section === 'journey'
      ? { year: '2024', duration: 'Month - Month', title: 'New Milestone', tag: 'Phase', desc: 'Description of this milestone', icon: '🚀' }
      : section === 'certificates'
      ? { title: 'New Certificate', org: 'Issuing Org', date: '2024', id: 'ID-000', skills: [] }
      : section === 'softwares'


      ? { label: 'New Tool', abbr: 'NT', color: '#666', dots: 3 }
      : section === 'personalSkills'
      ? { title: 'New Skill', image: '' }
      : null;
    
    if (newItem) {
      setData({ ...data, [section]: [...data[section], newItem] });
    }
  };

  const removeItem = (section, index) => {
    const newList = [...data[section]];
    newList.splice(index, 1);
    setData({ ...data, [section]: newList });
  };

  const updateItem = (section, index, field, value) => {
    const newList = [...data[section]];
    newList[index] = { ...newList[index], [field]: value };
    setData({ ...data, [section]: newList });
  };

  const updateTags = (index, tagsString) => {
    const tags = tagsString.split(',').map(t => t.trim()).filter(Boolean);
    updateItem('projects', index, 'tags', tags);
  };

  const updateFeatures = (index, featuresString) => {
    const features = featuresString.split(',').map(f => f.trim()).filter(Boolean);
    updateItem('projects', index, 'features', features);
  };


  return (
    <div className="admin-overlay" style={{
      position: 'fixed', inset: 0, zIndex: 10000,
      background: '#0a0a0a', color: '#fff',
      display: 'flex', flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: '#111'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 900, letterSpacing: '-0.02em' }}>ADMIN PANEL</h2>
          <span style={{ fontSize: '10px', color: '#666', border: '1px solid #333', padding: '2px 8px', borderRadius: '4px' }}>V1.0 LIVE EDITOR</span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={onReset} className="admin-btn secondary">
            <RotateCcw size={16} /> Reset Default
          </button>
          <button onClick={onSave} className="admin-btn primary">
            <Save size={16} /> Save Changes
          </button>
          <button onClick={onClose} style={{ color: '#666', marginLeft: '20px' }}>
            <X size={24} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <div style={{
          width: '260px', borderRight: '1px solid rgba(255,255,255,0.1)',
          padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px',
          background: '#0f0f0f'
        }}>
          {[
            { id: 'profile', label: 'Profile & About', icon: <Type size={18} /> },
            { id: 'projects', label: 'Projects List', icon: <Briefcase size={18} /> },
            { id: 'tech', label: 'Tech Stack', icon: <Code size={18} /> },
            { id: 'skills', label: 'Bento Skills', icon: <Sparkles size={18} /> },
            { id: 'journey', label: 'Journey Timeline', icon: <GraduationCap size={18} /> },
            { id: 'certificates', label: 'Certificates', icon: <GraduationCap size={18} /> },
            { id: 'intro', label: 'Intro Reveal', icon: <Sparkles size={18} /> },
            { id: 'contact', label: 'Contact Links', icon: <ImageIcon size={18} /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 16px', borderRadius: '8px',
                background: activeTab === tab.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                color: activeTab === tab.id ? '#fff' : '#666',
                textAlign: 'left', fontWeight: activeTab === tab.id ? 700 : 400,
                transition: '0.2s'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, padding: '40px', overflowY: 'auto', background: '#0a0a0a' }}>
          
          {/* INTRO TAB */}
          {activeTab === 'intro' && (
            <div className="admin-tab-content">
              <h3 className="admin-section-title">Cinematic Name Reveal</h3>
              
              <div className="admin-form-group">
                <label>Reveal Name (Main Title)</label>
                <input 
                  value={data.nameReveal.revealName} 
                  onChange={(e) => updateField('nameReveal', 'revealName', e.target.value)}
                  placeholder="e.g. VIJAY SINGH SENGAR"
                />
              </div>

              <div className="admin-form-group">

                <label>Marquee Text (Background scrolling text)</label>
                <input 
                  value={data.nameReveal.marquee} 
                  onChange={(e) => updateField('nameReveal', 'marquee', e.target.value)}
                  placeholder="e.g. DESIGNING FUTURE • CRAFTING CODE • "
                />
              </div>

              <div className="admin-form-group">
                <label>Taglines (Three distinct roles/phrases)</label>
                {data.nameReveal.taglines.map((tag, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                    <input 
                      value={tag} 
                      onChange={(e) => {
                        const newTags = [...data.nameReveal.taglines];
                        newTags[idx] = e.target.value;
                        updateField('nameReveal', 'taglines', newTags);
                      }}
                      placeholder={`Tagline ${idx + 1}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}

          {activeTab === 'profile' && (
            <div className="admin-section">
              <h3 className="admin-section-title">Profile Settings</h3>
              <div className="admin-form-grid">
                <div className="admin-input-group">
                  <label>Full Name</label>
                  <input type="text" value={data.profile.name} onChange={(e) => updateProfile('name', e.target.value)} />
                </div>
                <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Profile Photo</label>
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <img src={data.profile.photo} style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover', border: '1px solid #333' }} />
                    <div style={{ flex: 1 }}>
                      <input type="text" value={data.profile.photo} onChange={(e) => updateProfile('photo', e.target.value)} placeholder="Image URL" style={{ marginBottom: '8px' }} />
                      <label className="admin-btn small outline" style={{ width: 'fit-content', cursor: 'pointer' }}>
                        {uploading ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />} 
                        Upload Photo
                        <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(e, (url) => updateProfile('photo', url))} />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="admin-input-group">
                  <label>Roles (Comma separated)</label>
                  <input type="text" value={data.profile.roles.join(', ')} onChange={(e) => updateProfile('roles', e.target.value.split(',').map(r => r.trim()))} />
                </div>
                <div className="admin-input-group">
                  <label>Availability Status</label>
                  <select value={data.profile.availability} onChange={(e) => updateProfile('availability', e.target.value)}>
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>
                <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Hero headline (two+ words, e.g. DATA SCIENTIST)</label>
                  <input
                    type="text"
                    value={data.profile.heroHeadline ?? ''}
                    onChange={(e) => updateProfile('heroHeadline', e.target.value)}
                    placeholder="DATA SCIENTIST"
                  />
                </div>
                <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Hero focus line (under headline)</label>
                  <textarea
                    rows={2}
                    value={data.profile.heroFocus ?? ''}
                    onChange={(e) => updateProfile('heroFocus', e.target.value)}
                  />
                </div>
                <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Featured Quote</label>
                  <input type="text" value={data.profile.quote} onChange={(e) => updateProfile('quote', e.target.value)} />
                </div>
                <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Personal Philosophy / Mission</label>
                  <textarea value={data.profile.philosophy} onChange={(e) => updateProfile('philosophy', e.target.value)} rows={3} style={{ width: '100%', background: '#000', border: '1px solid #333', color: '#fff', padding: '10px', borderRadius: '8px' }} />
                </div>

                <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                  <label>About Me</label>
                  <textarea rows={6} value={data.profile.about} onChange={(e) => updateProfile('about', e.target.value)} />
                </div>

              </div>
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div className="admin-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 className="admin-section-title" style={{ margin: 0 }}>Portfolio Projects</h3>
                <button onClick={() => addItem('projects')} className="admin-btn small primary"><Plus size={14} /> Add Project</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {data.projects.map((proj, index) => (
                  <div key={index} style={{ padding: '20px', border: '1px solid #222', borderRadius: '12px', background: '#111' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                      <span style={{ fontWeight: 900, color: '#444' }}>PROJECT #{proj.id}</span>
                      <button onClick={() => removeItem('projects', index)} style={{ color: '#ff4444' }}><Trash2 size={18} /></button>
                    </div>
                    <div className="admin-form-grid">
                      <div className="admin-input-group">
                        <label>Title</label>
                        <input type="text" value={proj.title} onChange={(e) => updateItem('projects', index, 'title', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Category</label>
                        <input type="text" value={proj.category} onChange={(e) => updateItem('projects', index, 'category', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Year</label>
                        <input type="text" value={proj.year} onChange={(e) => updateItem('projects', index, 'year', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Size</label>
                        <select value={proj.size} onChange={(e) => updateItem('projects', index, 'size', e.target.value)}>
                          <option value="small">Small (1 col)</option>
                          <option value="medium">Medium (1 col)</option>
                          <option value="large">Large (2 col)</option>
                        </select>
                      </div>
                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Project Image</label>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                          <img src={proj.image} style={{ width: '80px', height: '50px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #333' }} />
                          <div style={{ flex: 1 }}>
                            <input type="text" value={proj.image} onChange={(e) => updateItem('projects', index, 'image', e.target.value)} placeholder="Image URL" style={{ marginBottom: '8px' }} />
                            <label className="admin-btn small outline" style={{ width: 'fit-content', cursor: 'pointer' }}>
                              {uploading ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />} 
                              Change Project Image
                              <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(e, (url) => updateItem('projects', index, 'image', url))} />
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Description</label>
                        <textarea rows={3} value={proj.description} onChange={(e) => updateItem('projects', index, 'description', e.target.value)} />
                      </div>
                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Tags (Comma separated)</label>
                        <input type="text" value={proj.tags.join(', ')} onChange={(e) => updateTags(index, e.target.value)} />
                      </div>

                      {/* NEW FIELDS */}
                      <div className="admin-input-group">
                        <label>Slug</label>
                        <input type="text" value={proj.slug || ''} onChange={(e) => updateItem('projects', index, 'slug', e.target.value)} />
                      </div>
                      <div className="admin-input-group" style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '25px' }}>
                        <input type="checkbox" checked={proj.isFeatured} onChange={(e) => updateItem('projects', index, 'isFeatured', e.target.checked)} style={{ width: '20px', height: '20px' }} />
                        <label style={{ margin: 0 }}>Featured Project</label>
                      </div>
                      <div className="admin-input-group">
                        <label>Client Name</label>
                        <input type="text" value={proj.clientName || ''} onChange={(e) => updateItem('projects', index, 'clientName', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Completion Date</label>
                        <input type="text" value={proj.completionDate || ''} onChange={(e) => updateItem('projects', index, 'completionDate', e.target.value)} />
                      </div>
                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Features List (Comma separated)</label>
                        <input type="text" value={(proj.features || []).join(', ')} onChange={(e) => updateFeatures(index, e.target.value)} />
                      </div>
                    </div>
                  </div>

                ))}
              </div>
            </div>
          )}

          {/* TECH STACK TAB */}
          {activeTab === 'tech' && (
            <div className="admin-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 className="admin-section-title" style={{ margin: 0 }}>Software & Tools</h3>
                <button onClick={() => addItem('softwares')} className="admin-btn small primary"><Plus size={14} /> Add Skill</button>
              </div>
              <div className="admin-form-grid">
                {data.softwares.map((s, index) => (
                  <div key={index} style={{ padding: '15px', border: '1px solid #222', borderRadius: '10px', background: '#111' }}>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                      <input type="text" placeholder="Label" value={s.label} onChange={(e) => updateItem('softwares', index, 'label', e.target.value)} />
                      <input type="text" placeholder="Abbr" style={{ width: '60px' }} value={s.abbr} onChange={(e) => updateItem('softwares', index, 'abbr', e.target.value)} />
                      <button onClick={() => removeItem('softwares', index)} style={{ color: '#ff4444' }}><Trash2 size={14} /></button>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <input type="color" value={s.color} onChange={(e) => updateItem('softwares', index, 'color', e.target.value)} style={{ width: '40px', height: '30px' }} />
                      <select value={s.dots} onChange={(e) => updateItem('softwares', index, 'dots', Number(e.target.value))} style={{ flex: 1 }}>
                        {[1,2,3,4,5].map(d => <option key={d} value={d}>{d} Dots</option>)}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BENTO SKILLS TAB */}
          {activeTab === 'skills' && (
            <div className="admin-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 className="admin-section-title" style={{ margin: 0 }}>Bento Skills</h3>
                  <p style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>Upload custom photos for the Bento grid cards. Blank images will use dynamic cinematic fallbacks.</p>
                </div>
                <button onClick={() => addItem('personalSkills')} className="admin-btn small primary"><Plus size={14} /> Add Skill</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {(data.personalSkills || []).map((skill, index) => (
                  <div key={index} style={{ padding: '20px', border: '1px solid #222', borderRadius: '12px', background: '#111' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <span style={{ fontWeight: 900, color: '#444' }}>SKILL #{index + 1}</span>
                      <button onClick={() => removeItem('personalSkills', index)} style={{ color: '#ff4444' }}><Trash2 size={16} /></button>
                    </div>
                    <div className="admin-form-grid">
                      <div className="admin-input-group">
                        <label>Skill Title</label>
                        <input type="text" value={skill.title} onChange={(e) => updateItem('personalSkills', index, 'title', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Custom Photo Background</label>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                          <img src={skill.image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop"} style={{ width: '80px', height: '50px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #333' }} />
                          <div style={{ flex: 1 }}>
                            <input type="text" value={skill.image || ''} onChange={(e) => updateItem('personalSkills', index, 'image', e.target.value)} placeholder="Leave blank for automatic image" style={{ marginBottom: '8px' }} />
                            <label className="admin-btn small outline" style={{ width: 'fit-content', cursor: 'pointer' }}>
                              {uploading ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />} 
                              Upload Photo
                              <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(e, (url) => updateItem('personalSkills', index, 'image', url))} />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* JOURNEY TAB */}
          {activeTab === 'journey' && (
            <div className="admin-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 className="admin-section-title" style={{ margin: 0 }}>Journey Timeline</h3>
                <button onClick={() => addItem('journey')} className="admin-btn small primary"><Plus size={14} /> Add Milestone</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {data.journey.map((item, index) => (
                  <div key={index} style={{ padding: '20px', border: '1px solid #222', borderRadius: '12px', background: '#111' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <span style={{ fontWeight: 900, color: '#444' }}>MILESTONE #{index + 1}</span>
                      <button onClick={() => removeItem('journey', index)} style={{ color: '#ff4444' }}><Trash2 size={16} /></button>
                    </div>
                    <div className="admin-form-grid">
                      <div className="admin-input-group">
                        <label>Year</label>
                        <input type="text" value={item.year} onChange={(e) => updateItem('journey', index, 'year', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Duration</label>
                        <input type="text" value={item.duration} onChange={(e) => updateItem('journey', index, 'duration', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Title</label>
                        <input type="text" value={item.title} onChange={(e) => updateItem('journey', index, 'title', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Tag / Phase</label>
                        <input type="text" value={item.tag} onChange={(e) => updateItem('journey', index, 'tag', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Icon (Emoji)</label>
                        <input type="text" value={item.icon} onChange={(e) => updateItem('journey', index, 'icon', e.target.value)} />
                      </div>
                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Description</label>
                        <textarea rows={3} value={item.desc || item.description} onChange={(e) => updateItem('journey', index, 'desc', e.target.value)} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* CERTIFICATES TAB */}
          {activeTab === 'certificates' && (
            <div className="admin-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 className="admin-section-title" style={{ margin: 0 }}>Certifications</h3>
                <button onClick={() => addItem('certificates')} className="admin-btn small primary"><Plus size={14} /> Add Certificate</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {(data.certificates || []).map((cert, index) => (

                  <div key={index} style={{ padding: '20px', border: '1px solid #222', borderRadius: '12px', background: '#111' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <span style={{ fontWeight: 900, color: '#444' }}>CERTIFICATE #{index + 1}</span>
                      <button onClick={() => removeItem('certificates', index)} style={{ color: '#ff4444' }}><Trash2 size={16} /></button>
                    </div>
                    <div className="admin-form-grid">
                      <div className="admin-input-group">
                        <label>Certificate Title</label>
                        <input type="text" value={cert.title} onChange={(e) => updateItem('certificates', index, 'title', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Issuing Organization</label>
                        <input type="text" value={cert.org} onChange={(e) => updateItem('certificates', index, 'org', e.target.value)} />
                      </div>
                      <div className="admin-input-group">
                        <label>Completion Date</label>
                        <input type="text" value={cert.date} onChange={(e) => updateItem('certificates', index, 'date', e.target.value)} />
                      </div>
                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Certificate Photo</label>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                          <img src={cert.image} style={{ width: '80px', height: '50px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #333' }} />
                          <div style={{ flex: 1 }}>
                            <input type="text" value={cert.image} onChange={(e) => updateItem('certificates', index, 'image', e.target.value)} placeholder="Image URL" style={{ marginBottom: '8px' }} />
                            <label className="admin-btn small outline" style={{ width: 'fit-content', cursor: 'pointer' }}>
                              {uploading ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />} 
                              Upload Certificate
                              <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(e, (url) => updateItem('certificates', index, 'image', url))} />
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="admin-input-group" style={{ gridColumn: 'span 2' }}>
                        <label>Skills (Comma separated)</label>
                        <input type="text" value={(cert.skills || []).join(', ')} onChange={(e) => {
                          const skills = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                          updateItem('certificates', index, 'skills', skills);
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="admin-section">
              <h3 className="admin-section-title">Contact & Socials</h3>
              <div className="admin-form-grid">
                <div className="admin-input-group">
                  <label>Phone Number</label>
                  <input type="text" value={data.contact.phone} onChange={(e) => updateContact('phone', e.target.value)} />
                </div>
                <div className="admin-input-group">
                  <label>Email Address</label>
                  <input type="text" value={data.contact.email} onChange={(e) => updateContact('email', e.target.value)} />
                </div>
                <div className="admin-input-group">
                  <label>LinkedIn Username</label>
                  <input type="text" value={data.contact.linkedin} onChange={(e) => updateContact('linkedin', e.target.value)} />
                </div>
                <div className="admin-input-group">
                  <label>GitHub Username</label>
                  <input type="text" value={data.contact.github} onChange={(e) => updateContact('github', e.target.value)} />
                </div>
                <div className="admin-input-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Address (shown on contact page, use line breaks)</label>
                  <textarea
                    rows={3}
                    value={data.contact.address ?? ''}
                    onChange={(e) => updateContact('address', e.target.value)}
                  />
                </div>
                
                <div className="admin-input-group" style={{ gridColumn: '1 / -1', marginTop: '10px', padding: '15px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '8px' }}>
                  <label style={{ color: '#d8b4fe' }}>Web3Forms Access Key (Makes the Contact Form Work!)</label>
                  <p style={{ fontSize: '11px', color: '#a78bfa', marginBottom: '10px' }}>
                    To receive emails from your portfolio, go to <a href="https://web3forms.com" target="_blank" rel="noreferrer" style={{ color: '#fff', textDecoration: 'underline' }}>web3forms.com</a>, enter your email, and paste the generated "Access Key" below.
                  </p>
                  <input type="text" value={data.contact.web3formsKey ?? ''} onChange={(e) => updateContact('web3formsKey', e.target.value)} placeholder="e.g. 12345678-abcd-efgh-ijkl-1234567890ab" />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      <style>{`
        .admin-overlay input, .admin-overlay textarea, .admin-overlay select {
          width: 100%;
          background: #1a1a1a;
          border: 1px solid #333;
          padding: 10px 14px;
          border-radius: 6px;
          color: #fff;
          font-size: 14px;
          outline: none;
          transition: 0.2s;
        }
        .admin-overlay input:focus, .admin-overlay textarea:focus {
          border-color: #555;
          background: #222;
        }
        .reveal-noise {
          position: absolute;
          inset: 0;
          opacity: 0.3;
          pointer-events: none;
          filter: contrast(150%) brightness(150%);
          background-image: repeating-radial-gradient(
            circle at 50% 50%,
            rgba(255, 255, 255, 0.035) 0,
            rgba(255, 255, 255, 0.035) 1px,
            transparent 1px,
            transparent 4px
          );
          mix-blend-mode: overlay;
        }
        .admin-section-title {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 24px;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .admin-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .admin-input-group label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 8px;
          letter-spacing: 0.05em;
        }
        .admin-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          transition: 0.2s;
          cursor: pointer;
        }
        .admin-btn.primary { background: #fff; color: #000; }
        .admin-btn.primary:hover { background: #e0e0e0; }
        .admin-btn.secondary { background: #222; color: #fff; }
        .admin-btn.secondary:hover { background: #333; }
        .admin-btn.small { padding: 6px 12px; font-size: 12px; }
      `}</style>
    </div>
  );
}
