'use client';

import { useState } from 'react';
import styles from './page.module.css';

// ─────────────────────────────────────────────────────────────
// Initial content mirrors the current en.json / ar.json files
// When backend is ready, this will be fetched from an API
// ─────────────────────────────────────────────────────────────
const initialContent = {
  hero: {
    en: {
      title: 'Ajwah Cultural Council',
      subtitle: 'By science and knowledge we create generations',
      text: 'We are a youth cultural council dedicated to the educational, academic, scientific, and cultural aspects of the Ajwah region. We aim to empower youth and build a bright future through knowledge.',
      join_now: 'Join Us Now',
      learn_more: 'Learn More',
    },
    ar: {
      title: 'مجلس أجوة الثقافي',
      subtitle: 'بالعلم والمعرفة نصنع الأجيال',
      text: 'نحن مجلس شبابي ثقافي يهتم بالجانب التعليمي والأكاديمي والعلمي والثقافي في منطقة أجوه، ونهدف إلى تمكين الشباب وبناء مستقبل مشرق بالعلم والمعرفة.',
      join_now: 'انضم إلينا الآن',
      learn_more: 'اعرف المزيد',
    },
  },
  about: {
    en: {
      section_subtitle: 'Get to Know Us',
      section_title: 'Who We Are',
      description_1: 'Ajwah Cultural Council is a leading youth council dedicated to educational, academic, scientific, and cultural growth in the Ajwah region. We strive to provide a stimulating environment for students and youth, activate cultural and scientific movement, and bridge generations to build an educated society contributing to the nation\'s progress.',
      description_2: 'We believe that knowledge is the fundamental pillar of any development. Therefore, we focus our efforts on supporting students in their educational journeys, encouraging young talents, and providing the necessary scientific resources to achieve excellence.',
      stat_students: '500+ Beneficiary Students',
      stat_events: '20+ Cultural Events',
    },
    ar: {
      section_subtitle: 'تعرف علينا',
      section_title: 'من نحن',
      description_1: 'مجلس أجوه الثقافي هو مجلس شبابي رائد يهتم بالجانب التعليمي والأكاديمي والعلمي والثقافي في منطقة أجوه.',
      description_2: 'نحن نؤمن بأن العلم هو الركيزة الأساسية لأي تطور، ولذلك نركز جهودنا على دعم الطلاب في مسيراتهم الدراسية.',
      stat_students: '+500 طالب مستفيد',
      stat_events: '+20 فعالية ثقافية',
    },
  },
  vision: {
    en: {
      title: 'Council Vision',
      text: 'The council aims to be a comprehensive source of growth and giving, making the Ajwah region a leader in scientific and cultural aspects, graduated an excellent cadre of specialists in various university disciplines in the near future.',
    },
    ar: {
      title: 'رؤية المجلس',
      text: 'أن يكون المجلس منطلقاً وعطاءً شاملاً، بحيث تكون منطقة أجوه الرائدة في الجانب العلمي والثقافي.',
    },
  },
  mission: {
    en: {
      title: 'Council Mission',
      text: 'Providing all means of academic and cultural support for the youth of the region, and building a conscious generation capable of innovation and scientific excellence.',
    },
    ar: {
      title: 'رسالة المجلس',
      text: 'توفير كافة سبل الدعم الأكاديمي والثقافي لشباب المنطقة، وبناء جيل واعٍ قادر على الابتكار والتميز العلمي.',
    },
  },
  team: {
    title_en: 'Leadership & Team',
    title_ar: 'القيادة وفريق العمل',
    subtitle_en: 'Meet the leadership of Ajwah Cultural Council',
    subtitle_ar: 'تعرف على قيادة مجلس أجوة الثقافي',
    items: [
      {
        id: 1,
        media_url: '/team/head-placeholder.jpg',
        en: { 
          name: 'Dr. Ammar Mohammed Qaid', 
          role: 'Vice Chairman of Board of Trustees',
          education: 'Bachelor of General Medicine and Surgery - University of Aden 2024/2025'
        },
        ar: { 
          name: 'د.عمار محمد قائد', 
          role: 'نائب رئيس مجلس الأمناء',
          education: 'حاصل على شهادة بكلاريوس طب عام وجراحة - جامعة عدن عام ٢٠٢٤/٢٠٢٥'
        },
      },
      {
        id: 2,
        media_url: '/team/member-placeholder.jpg',
        en: { 
          name: 'Mansour Mohammed Ali', 
          role: 'Secretary of Board of Trustees',
          education: 'Bachelor of Mathematics/Physics - University of Aden',
          experience: '5 years teaching Mathematics at Loshar School, 4 years teaching Mathematics and Physics in Al-Shaib Directorate'
        },
        ar: { 
          name: 'أ.منصور محمد علي', 
          role: 'أمين السر مجلس الأمناء',
          education: 'حاصل على شهادة بكلاريوس رياضيات/ فيزياء - جامعة عدن',
          experience: 'عمل لتدريس مادة الرياضيات 5 سنين مدرسة لوشار، يعمل كمدرس لمادة الرياضيات والفيزياء 4 سنين في مديرية الشعيب'
        },
      },
      {
        id: 3,
        media_url: '/team/member-placeholder.jpg',
        en: { 
          name: 'Eng. Abdullatif Qaid Rashid', 
          role: 'Secretary of Board of Trustees',
          education: 'Bachelor of Mechanical Engineering - University of Aden 2018',
          experience: 'Graphic Designer at Dezani Office (2019-2021), Mechanical Engineer at Plasco Company (2021-2024), Mechanical Engineer at National Cement Company (2024-present)'
        },
        ar: { 
          name: 'م.عبداللطيف قايد راشد', 
          role: 'أمين السر مجلس الأمناء',
          education: 'حاصل على شهادة البكالوريوس في الهندسة الميكانيكية- جامعة عدن عام ٢٠١٨م',
          experience: 'مصمم جرافيكس - مكتب ديزاني - الضالع (٢٠١٩ - ٢٠٢١م)، مهندس ميكانيكا لدى شركة بلاسكو - تعز (٢٠٢١ - ٢٠٢٤م)، مهندس وأخصائي صيانة ميكانيكية الوطنية للاسمنت- لحج (٢٠٢٤ - حتى الآن)'
        },
      },
      {
        id: 4,
        media_url: '/team/member-placeholder.jpg',
        en: { 
          name: 'Dr. Mohammed Naji Al-Adhini', 
          role: 'Member and Rapporteur of Board of Trustees',
          education: 'Second Level General Medicine and Surgery - University of Aden'
        },
        ar: { 
          name: 'د.محمد ناجي الاذيني', 
          role: 'عضو ومقرر مجلس الأمناء',
          education: 'مستوى ثاني طب عام وجراحة - جامعة عدن'
        },
      },
      {
        id: 5,
        media_url: '/team/member-placeholder.jpg',
        en: { 
          name: 'Executive Director', 
          role: 'Executive Director',
          education: 'Bachelor of Industrial and Production Engineering - University of Aden',
          experience: 'Field Engineer at ACTED and Public Works during 2025, Occupational Safety Supervisor at Public Works'
        },
        ar: { 
          name: 'المدير التنفيذي', 
          role: 'المدير التنفيذي',
          education: 'حاصل على شهادة البكالوريوس- هندسة صناعية وإنتاج - جامعة عدن',
          experience: 'عمل كمهندس ميداني لدى منظمة اكتد والأشغال العامة خلال العام ٢٠٢٥م كمشرف السلامه المهنيه لدى الأشغال العامة'
        },
      },
      {
        id: 6,
        media_url: '/team/member-placeholder.jpg',
        en: { 
          name: 'Dr. Abdulrahman Ahmed Saleh', 
          role: 'Financial Officer',
          education: 'Bachelor of Laboratory Sciences - Community College, Anesthesia Diploma - Amin Nasher Institute for Health Sciences'
        },
        ar: { 
          name: 'د.عبدالرحمن احمد صالح', 
          role: 'المسؤول المالي',
          education: 'حاصل شهادة بكلاريوس مختبرات - كلية المجتمع، دبلوم تخدير معهد أمين ناشر للعلوم الصحية'
        },
      },
    ],
  },
  news: {
    items: [
      {
        id: 1,
        media_url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        en: { title: 'Academic Skills Course Launch', date: 'September 10, 2026', description: 'The first sessions of the Academic Skills course for high school students began today at the council headquarters.' },
        ar: { title: 'انطلاق دورة المهارات الأكاديمية', date: '10 سبتمبر 2026', description: 'بدأت اليوم أولى جلسات دورة المهارات الأكاديمية لطلاب المرحلة الثانوية في مقر المجلس.' },
      },
      {
        id: 2,
        media_url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        en: { title: 'Honoring Outstanding Students', date: 'August 25, 2026', description: 'The council held a ceremony to honor outstanding students to motivate them for further achievement.' },
        ar: { title: 'تكريم المتفوقين في منطقة أجوه', date: '25 أغسطس 2026', description: 'أقام المجلس حفلاً بهيجاً لتكريم الطلبة المتفوقين دراسياً تحفيزاً لهم على المزيد من الإنجاز.' },
      },
      {
        id: 3,
        media_url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        en: { title: 'Opening of the Updated Electronic Library', date: 'July 15, 2026', description: 'We are pleased to announce the update of the library\'s electronic platform to include more than 10,000 modern scientific references.' },
        ar: { title: 'افتتاح المكتبة الإلكترونية المحدثة', date: '15 يوليو 2026', description: 'يسرنا إعلان تحديث المنصة الإلكترونية للمكتبة لتضم أكثر من 10,000 مرجع علمي حديث.' },
      },
    ],
  },
  contact: {
    en: {
      hq_title: 'Main Headquarters - Ajwah Region',
      hq_address: 'King Abdulaziz Road - Al Zahra District',
      hq_city: '23424 Ajwah',
      hq_country: 'Saudi Arabia',
      riyadh_title: 'Riyadh Office',
      riyadh_address: 'Othman Bin Affan Road - Al Taawun District',
      riyadh_city: '12478 Riyadh',
      riyadh_country: 'Saudi Arabia',
    },
    ar: {
      hq_title: 'المقر الرئيسي - منطقة أجوه',
      hq_address: 'طريق الملك عبدالعزيز - حي الزهراء',
      hq_city: '23424 أجوه',
      hq_country: 'المملكة العربية السعودية',
      riyadh_title: 'مكتب الرياض',
      riyadh_address: 'طريق عثمان بن عفان - حي التعاون',
      riyadh_city: '12478 الرياض',
      riyadh_country: 'المملكة العربية السعودية',
    },
  },
};

const SECTIONS = [
  { id: 'hero',    label: 'Hero Section',    icon: '🏠' },
  { id: 'about',   label: 'About Section',   icon: '👥' },
  { id: 'vision',  label: 'Vision',          icon: '🎯' },
  { id: 'mission', label: 'Mission',         icon: '🚀' },
  { id: 'team',    label: 'Team & Leadership', icon: '👔' },
  { id: 'news',    label: 'News & Events',   icon: '📰' },
  { id: 'contact', label: 'Contact Info',    icon: '📍' },
];

// ─── Reusable bilingual field editor with auto-translation ────────────────────────
function BilingualField({ label, enValue, arValue, onEnChange, onArChange, multiline }) {
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState('');
  const Tag = multiline ? 'textarea' : 'input';

  // Auto-translate function using Google Translate API (free tier)
  const handleAutoTranslate = async (sourceText, sourceLang, targetLang) => {
    if (!sourceText.trim()) {
      setTranslationError('Please enter text to translate');
      return;
    }

    setIsTranslating(true);
    setTranslationError('');

    try {
      // Using MyMemory Translation API (free, no API key required)
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${sourceLang}|${targetLang}`
      );
      
      const data = await response.json();
      
      if (data.responseStatus === 200 && data.responseData) {
        const translatedText = data.responseData.translatedText;
        
        if (targetLang === 'ar') {
          onArChange(translatedText);
        } else {
          onEnChange(translatedText);
        }
      } else {
        setTranslationError('Translation failed. Please try again.');
      }
    } catch (error) {
      console.error('Translation error:', error);
      setTranslationError('Translation service unavailable');
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className={styles.fieldGroup}>
      <div className={styles.fieldLabel}>{label}</div>
      <div className={styles.fieldRow}>
        <div className={styles.langColumn}>
          <div className={styles.langHeader}>
            <span className={styles.langTag} data-lang="en">🇬🇧 English</span>
            <button
              type="button"
              className={styles.translateBtn}
              onClick={() => handleAutoTranslate(enValue, 'en', 'ar')}
              disabled={isTranslating || !enValue.trim()}
              title="Translate to Arabic"
            >
              {isTranslating ? '⏳' : '🔄'} EN → AR
            </button>
          </div>
          <Tag
            className={styles.fieldInput}
            value={enValue}
            onChange={(e) => onEnChange(e.target.value)}
            rows={multiline ? 3 : undefined}
            dir="ltr"
            placeholder="Enter English text..."
          />
        </div>
        <div className={styles.langColumn}>
          <div className={styles.langHeader}>
            <span className={styles.langTag} data-lang="ar">🇸🇦 Arabic</span>
            <button
              type="button"
              className={styles.translateBtn}
              onClick={() => handleAutoTranslate(arValue, 'ar', 'en')}
              disabled={isTranslating || !arValue.trim()}
              title="Translate to English"
            >
              {isTranslating ? '⏳' : '🔄'} AR → EN
            </button>
          </div>
          <Tag
            className={styles.fieldInput}
            value={arValue}
            onChange={(e) => onArChange(e.target.value)}
            rows={multiline ? 3 : undefined}
            dir="rtl"
            placeholder="أدخل النص العربي..."
          />
        </div>
      </div>
      {translationError && (
        <div className={styles.translationError}>{translationError}</div>
      )}
    </div>
  );
}

// ─── Reusable Media field editor (Upload OR Link) ───
function MediaField({ label, value, onChange }) {
  const [uploadMode, setUploadMode] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a local blob URL for preview (since no backend yet)
      const blobUrl = URL.createObjectURL(file);
      onChange(blobUrl);
    }
  };

  return (
    <div className={styles.fieldGroup}>
      <div className={styles.fieldLabel}>{label}</div>
      <div className={styles.fieldRow} style={{ gridTemplateColumns: '1fr' }}>
        <div className={styles.langColumn}>
          
          <div className={styles.mediaToggle}>
            <button 
              className={!uploadMode ? styles.mediaToggleBtnActive : styles.mediaToggleBtn}
              onClick={() => setUploadMode(false)}
            >🔗 URL Link</button>
            <button 
              className={uploadMode ? styles.mediaToggleBtnActive : styles.mediaToggleBtn}
              onClick={() => setUploadMode(true)}
            >📁 Upload File</button>
          </div>

          {!uploadMode ? (
            <input
              className={styles.fieldInput}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              dir="ltr"
              placeholder="https://..."
            />
          ) : (
            <div className={styles.uploadArea}>
              <input 
                type="file" 
                accept="image/*,video/*"
                onChange={handleFileUpload}
                className={styles.fileInput}
              />
              <p className={styles.uploadHint}>
                {value && value.startsWith('blob:') ? '✅ Local file ready for preview' : (value ? 'Previous media saved' : 'No file chosen')}
              </p>
            </div>
          )}
          
          {/* Instantly see what you uploaded */}
          {value && (
            <div className={styles.mediaPreviewBox}>
              <img src={value} alt="Media Preview" className={styles.mediaPreviewImg} onError={(e) => e.target.style.display='none'} />
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}

// ─── Section editors ────────────────────────────────────────
function HeroEditor({ data, onChange }) {
  const fields = ['title', 'subtitle', 'text', 'join_now', 'learn_more'];
  const multiline = ['text'];
  return (
    <div className={styles.sectionEditor}>
      {fields.map(f => (
        <BilingualField
          key={f}
          label={f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
          enValue={data.en[f]}
          arValue={data.ar[f]}
          onEnChange={v => onChange({ ...data, en: { ...data.en, [f]: v } })}
          onArChange={v => onChange({ ...data, ar: { ...data.ar, [f]: v } })}
          multiline={multiline.includes(f)}
        />
      ))}
    </div>
  );
}

function AboutEditor({ data, onChange }) {
  const fields = ['section_subtitle', 'section_title', 'description_1', 'description_2', 'stat_students', 'stat_events'];
  const multiline = ['description_1', 'description_2'];
  return (
    <div className={styles.sectionEditor}>
      {fields.map(f => (
        <BilingualField
          key={f}
          label={f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
          enValue={data.en[f]}
          arValue={data.ar[f]}
          onEnChange={v => onChange({ ...data, en: { ...data.en, [f]: v } })}
          onArChange={v => onChange({ ...data, ar: { ...data.ar, [f]: v } })}
          multiline={multiline.includes(f)}
        />
      ))}
    </div>
  );
}

function SimpleCardEditor({ data, onChange, label }) {
  return (
    <div className={styles.sectionEditor}>
      <BilingualField
        label={`${label} Title`}
        enValue={data.en.title}
        arValue={data.ar.title}
        onEnChange={v => onChange({ ...data, en: { ...data.en, title: v } })}
        onArChange={v => onChange({ ...data, ar: { ...data.ar, title: v } })}
      />
      <BilingualField
        label={`${label} Text`}
        enValue={data.en.text}
        arValue={data.ar.text}
        onEnChange={v => onChange({ ...data, en: { ...data.en, text: v } })}
        onArChange={v => onChange({ ...data, ar: { ...data.ar, text: v } })}
        multiline
      />
    </div>
  );
}

function TeamEditor({ data, onChange }) {
  const [editingId, setEditingId] = useState(null);
  const [viewingId, setViewingId] = useState(null);

  const handleDelete = (idx) => {
    if (confirm('Are you sure you want to delete this team member?')) {
      const items = data.items.filter((_, i) => i !== idx);
      onChange({ ...data, items });
    }
  };

  return (
    <div className={styles.sectionEditor}>
      <BilingualField
        label="Section Title"
        enValue={data.title_en}
        arValue={data.title_ar}
        onEnChange={v => onChange({ ...data, title_en: v })}
        onArChange={v => onChange({ ...data, title_ar: v })}
      />
      <BilingualField
        label="Section Subtitle"
        enValue={data.subtitle_en}
        arValue={data.subtitle_ar}
        onEnChange={v => onChange({ ...data, subtitle_en: v })}
        onArChange={v => onChange({ ...data, subtitle_ar: v })}
      />
      <div className={styles.subSectionTitle} style={{marginTop: '40px'}}>👥 Team Members</div>
      {data.items.map((item, idx) => (
        <div key={item.id} className={styles.newsItemBlock}>
          <div className={styles.newsItemHeader}>
            <span className={styles.newsItemBadge}>👔 Member #{idx + 1}</span>
            <div className={styles.itemActions}>
              <button
                className={styles.viewItemBtn}
                onClick={() => setViewingId(viewingId === item.id ? null : item.id)}
                title="View"
              >
                👁️ View
              </button>
              <button
                className={styles.editItemBtn}
                onClick={() => setEditingId(editingId === item.id ? null : item.id)}
                title="Edit"
              >
                ✏️ Edit
              </button>
              <button
                className={styles.deleteItemBtn}
                onClick={() => handleDelete(idx)}
                title="Delete"
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          {/* View Mode */}
          {viewingId === item.id && (
            <div className={styles.viewMode}>
              <div className={styles.viewRow}>
                <strong>Name (EN):</strong> {item.en.name}
              </div>
              <div className={styles.viewRow}>
                <strong>Name (AR):</strong> {item.ar.name}
              </div>
              <div className={styles.viewRow}>
                <strong>Role (EN):</strong> {item.en.role}
              </div>
              <div className={styles.viewRow}>
                <strong>Role (AR):</strong> {item.ar.role}
              </div>
              {item.en.education && (
                <div className={styles.viewRow}>
                  <strong>Education (EN):</strong> {item.en.education}
                </div>
              )}
              {item.ar.education && (
                <div className={styles.viewRow}>
                  <strong>Education (AR):</strong> {item.ar.education}
                </div>
              )}
              {item.en.experience && (
                <div className={styles.viewRow}>
                  <strong>Experience (EN):</strong> {item.en.experience}
                </div>
              )}
              {item.ar.experience && (
                <div className={styles.viewRow}>
                  <strong>Experience (AR):</strong> {item.ar.experience}
                </div>
              )}
              {item.media_url && (
                <div className={styles.viewRow}>
                  <strong>Profile Image:</strong>
                  <img src={item.media_url} alt="Profile" className={styles.viewImage} />
                </div>
              )}
            </div>
          )}

          {/* Edit Mode */}
          {editingId === item.id && (
            <div className={styles.editMode}>
              <MediaField
                label="Profile Image"
                value={item.media_url || ''}
                onChange={v => {
                  const items = [...data.items];
                  items[idx] = { ...items[idx], media_url: v };
                  onChange({ ...data, items });
                }}
              />
              {['name', 'role', 'education', 'experience'].map(f => (
                <BilingualField
                  key={f}
                  label={f.charAt(0).toUpperCase() + f.slice(1)}
                  enValue={item.en[f] || ''}
                  arValue={item.ar[f] || ''}
                  onEnChange={v => {
                    const items = [...data.items];
                    items[idx] = { ...items[idx], en: { ...items[idx].en, [f]: v } };
                    onChange({ ...data, items });
                  }}
                  onArChange={v => {
                    const items = [...data.items];
                    items[idx] = { ...items[idx], ar: { ...items[idx].ar, [f]: v } };
                    onChange({ ...data, items });
                  }}
                  multiline={f === 'education' || f === 'experience'}
                />
              ))}
            </div>
          )}
        </div>
      ))}
      <button
        className={styles.addNewsBtn}
        onClick={() => {
          onChange({
            ...data,
            items: [...data.items, {
              id: Date.now(),
              media_url: '',
              en: { name: '', role: '', education: '', experience: '' },
              ar: { name: '', role: '', education: '', experience: '' },
            }],
          });
        }}
      >
        + Add Team Member
      </button>
    </div>
  );
}

function NewsEditor({ data, onChange }) {
  const [editingId, setEditingId] = useState(null);
  const [viewingId, setViewingId] = useState(null);

  const handleDelete = (idx) => {
    if (confirm('Are you sure you want to delete this news item?')) {
      const items = data.items.filter((_, i) => i !== idx);
      onChange({ ...data, items });
    }
  };

  return (
    <div className={styles.sectionEditor}>
      {data.items.map((item, idx) => (
        <div key={item.id} className={styles.newsItemBlock}>
          <div className={styles.newsItemHeader}>
            <span className={styles.newsItemBadge}>📰 News #{idx + 1}</span>
            <div className={styles.itemActions}>
              <button
                className={styles.viewItemBtn}
                onClick={() => setViewingId(viewingId === item.id ? null : item.id)}
                title="View"
              >
                👁️ View
              </button>
              <button
                className={styles.editItemBtn}
                onClick={() => setEditingId(editingId === item.id ? null : item.id)}
                title="Edit"
              >
                ✏️ Edit
              </button>
              <button
                className={styles.deleteItemBtn}
                onClick={() => handleDelete(idx)}
                title="Delete"
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          {/* View Mode */}
          {viewingId === item.id && (
            <div className={styles.viewMode}>
              <div className={styles.viewRow}>
                <strong>Title (EN):</strong> {item.en.title}
              </div>
              <div className={styles.viewRow}>
                <strong>Title (AR):</strong> {item.ar.title}
              </div>
              <div className={styles.viewRow}>
                <strong>Date (EN):</strong> {item.en.date}
              </div>
              <div className={styles.viewRow}>
                <strong>Date (AR):</strong> {item.ar.date}
              </div>
              <div className={styles.viewRow}>
                <strong>Description (EN):</strong> {item.en.description}
              </div>
              <div className={styles.viewRow}>
                <strong>Description (AR):</strong> {item.ar.description}
              </div>
              {item.media_url && (
                <div className={styles.viewRow}>
                  <strong>Media:</strong>
                  <img src={item.media_url} alt="Preview" className={styles.viewImage} />
                </div>
              )}
            </div>
          )}

          {/* Edit Mode */}
          {editingId === item.id && (
            <div className={styles.editMode}>
              <MediaField
                label="Media (Image or Video)"
                value={item.media_url || ''}
                onChange={v => {
                  const items = [...data.items];
                  items[idx] = { ...items[idx], media_url: v };
                  onChange({ ...data, items });
                }}
              />
              {['title', 'date', 'description'].map(f => (
                <BilingualField
                  key={f}
                  label={f.charAt(0).toUpperCase() + f.slice(1)}
                  enValue={item.en[f]}
                  arValue={item.ar[f]}
                  onEnChange={v => {
                    const items = [...data.items];
                    items[idx] = { ...items[idx], en: { ...items[idx].en, [f]: v } };
                    onChange({ ...data, items });
                  }}
                  onArChange={v => {
                    const items = [...data.items];
                    items[idx] = { ...items[idx], ar: { ...items[idx].ar, [f]: v } };
                    onChange({ ...data, items });
                  }}
                  multiline={f === 'description'}
                />
              ))}
            </div>
          )}
        </div>
      ))}
      <button
        className={styles.addNewsBtn}
        onClick={() => {
          onChange({
            ...data,
            items: [...data.items, {
              id: Date.now(),
              media_url: '',
              en: { title: '', date: '', description: '' },
              ar: { title: '', date: '', description: '' },
            }],
          });
        }}
      >
        + Add News Item
      </button>
    </div>
  );
}

function ContactEditor({ data, onChange }) {
  const hqFields = ['hq_title', 'hq_address', 'hq_city', 'hq_country'];
  const ryadhFields = ['riyadh_title', 'riyadh_address', 'riyadh_city', 'riyadh_country'];
  return (
    <div className={styles.sectionEditor}>
      <div className={styles.subSectionTitle}>🏢 Main Headquarters</div>
      {hqFields.map(f => (
        <BilingualField
          key={f}
          label={f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
          enValue={data.en[f]}
          arValue={data.ar[f]}
          onEnChange={v => onChange({ ...data, en: { ...data.en, [f]: v } })}
          onArChange={v => onChange({ ...data, ar: { ...data.ar, [f]: v } })}
        />
      ))}
      <div className={styles.subSectionTitle}>🏢 Riyadh Office</div>
      {ryadhFields.map(f => (
        <BilingualField
          key={f}
          label={f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
          enValue={data.en[f]}
          arValue={data.ar[f]}
          onEnChange={v => onChange({ ...data, en: { ...data.en, [f]: v } })}
          onArChange={v => onChange({ ...data, ar: { ...data.ar, [f]: v } })}
        />
      ))}
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────
export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('hero');
  const [content, setContent] = useState(initialContent);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Backend integration point — will save to API in future
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateSection = (key) => (val) => {
    setContent(prev => ({ ...prev, [key]: val }));
  };

  const renderEditor = () => {
    switch (activeSection) {
      case 'hero':    return <HeroEditor    data={content.hero}    onChange={updateSection('hero')} />;
      case 'about':   return <AboutEditor   data={content.about}   onChange={updateSection('about')} />;
      case 'vision':  return <SimpleCardEditor data={content.vision}  onChange={updateSection('vision')}  label="Vision" />;
      case 'mission': return <SimpleCardEditor data={content.mission} onChange={updateSection('mission')} label="Mission" />;
      case 'team':    return <TeamEditor    data={content.team}    onChange={updateSection('team')} />;
      case 'news':    return <NewsEditor    data={content.news}    onChange={updateSection('news')} />;
      case 'contact': return <ContactEditor data={content.contact} onChange={updateSection('contact')} />;
      default: return null;
    }
  };

  const current = SECTIONS.find(s => s.id === activeSection);

  return (
    <div className={styles.dashboardRoot}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarBrand}>
          <img src="/logo.png" alt="Ajwah Logo" className={styles.sidebarLogo} />
          <div className={styles.sidebarBrandText}>
            <span className={styles.sidebarTitle}>Admin Panel</span>
            <span className={styles.sidebarSubtitle}>Ajwah Cultural Council</span>
          </div>
        </div>

        <nav className={styles.sidebarNav}>
          <div className={styles.navGroupLabel}>Content Sections</div>
          {SECTIONS.map(sec => (
            <button
              key={sec.id}
              className={`${styles.navItem} ${activeSection === sec.id ? styles.navItemActive : ''}`}
              onClick={() => setActiveSection(sec.id)}
            >
              <span className={styles.navIcon}>{sec.icon}</span>
              <span className={styles.navLabel}>{sec.label}</span>
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <a href="/en" target="_blank" className={styles.previewLink}>
            🌐 Preview Website
          </a>
          <div className={styles.backendNote}>
            🔌 Backend integration coming soon
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className={styles.mainContent}>
        {/* Header bar */}
        <div className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <h1 className={styles.pageTitle}>
              {current?.icon} {current?.label}
            </h1>
            <p className={styles.pageSubtitle}>
              Edit content in both English and Arabic side by side
            </p>
          </div>
          <div className={styles.topBarRight}>
            {saved && (
              <span className={styles.savedBadge}>✅ Changes saved!</span>
            )}
            <button className={styles.saveBtn} onClick={handleSave}>
              💾 Save Changes
            </button>
          </div>
        </div>

        {/* Language legend */}
        <div className={styles.langLegend}>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} data-lang="en" />
            English (LTR)
          </div>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} data-lang="ar" />
            Arabic (RTL)
          </div>
          <div className={styles.legendNote}>
            ⚡ Changes are live in the editor — connect a backend to persist them
          </div>
        </div>

        {/* Section editor */}
        <div className={styles.editorContainer}>
          {renderEditor()}
        </div>
      </main>
    </div>
  );
}
