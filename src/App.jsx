import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Palette, Save, Printer, Smile, X, 
  ChevronLeft, ChevronRight, Upload, Trash2,
  Calendar as CalendarIcon, Type, ZoomIn, ZoomOut, Image as ImageIcon
} from 'lucide-react';

// --- UTILS ---
const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

// --- ASSETS ---
const stickerPack = ["❤️", "🎂", "✨", "🌸", "🎀", "🧸", "📅", "✈️", "💍", "☕", "🌙", "🎵", "📷", "🥑", "🥂", "🧘‍♀️", "🌵", "🐶", "🐱", "🦄", "🌈", "🍓", "🍟", "🍕", "⭐", "🎉", "🔥", "💻", "📚", "✏️", "🎄", "🎃", "👻", "🥚", "🍂"];

const fonts = [
  { name: 'Clásica', value: 'font-serif' },
  { name: 'Moderna', value: 'font-sans' },
  { name: 'Máquina', value: 'font-mono' },
  { name: 'Manuscrita', value: "'Dancing Script', cursive" },
  { name: 'Divertida', value: "'Pacifico', cursive" },
  { name: 'Elegante', value: "'Playfair Display', serif" },
  { name: 'Negrita', value: "'Abril Fatface', cursive" },
  { name: 'A mano', value: "'Indie Flower', cursive" },
  { name: 'Retro', value: "'Lobster', cursive" },
];

const layoutStyles = [
  { id: 'cards', name: 'Tarjetas' }, 
  { id: 'minimal', name: 'Minimal' }, 
  { id: 'bubble', name: 'Burbujas' }, 
  { id: 'lines', name: 'Agenda' }, 
  { id: 'neon', name: 'Neón' }, 
  { id: 'classic', name: 'Clásico' }
];

// --- COMPONENTES UI ---

const Button = ({ onClick, children, className = "", variant = "primary", disabled = false }) => {
  const variants = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white shadow-blue-200 shadow-sm",
    secondary: "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200",
    danger: "bg-rose-50 text-rose-500 hover:bg-rose-100 border border-rose-200"
  };
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`px-4 py-2 rounded-xl flex items-center justify-center gap-2 font-medium transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 print:hidden">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full text-slate-500"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
};

// --- COMPONENTE PÁGINA DE CALENDARIO ---
const CalendarPage = ({ 
    year, 
    month, 
    design, 
    events, 
    stickers, 
    bgImage, 
    onDayClick, 
    isPrintMode = false 
}) => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days = [];
    const today = new Date();

    const currentMonthStickers = stickers.filter(s => s.month === month && s.year === year);

    for (let i = 0; i < firstDay; i++) {
        days.push(<div key={`empty-${i}`} className="min-h-[1.5rem]"></div>);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const dateKey = `${year}-${month}-${d}`;
        const hasEvent = events[dateKey];
        const isToday = !isPrintMode && d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        
        let cellClass = "relative group p-1 sm:p-2 flex flex-col z-10 transition-colors duration-200 ";
        let innerContent = null;

        if (design.layoutStyle === 'cards') {
            cellClass += "bg-white/80 border border-slate-100 rounded-lg shadow-sm min-h-[50px] sm:min-h-[70px]";
        } else if (design.layoutStyle === 'minimal') {
            cellClass += "border-b border-slate-200 items-center min-h-[50px]";
        } else if (design.layoutStyle === 'bubble') {
            cellClass += "items-center min-h-[50px]";
        } else if (design.layoutStyle === 'lines') {
            cellClass += "border-t border-slate-300 items-start min-h-[50px]";
        } else if (design.layoutStyle === 'neon') {
            cellClass += "border border-slate-300 rounded m-0.5 min-h-[50px]";
        } else { 
            cellClass += "rounded-lg min-h-[50px] sm:min-h-[70px]";
        }

        if (!isPrintMode) cellClass += " cursor-pointer hover:bg-black/5";

        const numStyle = { color: isToday ? design.accentColor : design.textColor };
        
        if (design.layoutStyle === 'bubble') {
            innerContent = (
                <span className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-sm sm:text-lg font-bold" 
                    style={{ backgroundColor: isToday ? design.accentColor : 'transparent', color: isToday ? '#fff' : design.textColor }}>
                    {d}
                </span>
            );
        } else {
            innerContent = (
                <span className={`text-base sm:text-lg font-bold ${isToday ? 'scale-110' : ''}`} style={numStyle}>{d}</span>
            );
        }

        days.push(
            <div 
                key={d} 
                onClick={() => !isPrintMode && onDayClick && onDayClick(d)}
                className={cellClass}
                style={design.layoutStyle === 'neon' && isToday ? { borderColor: design.accentColor, borderWidth: '2px' } : {}}
            >
                {innerContent}
                {hasEvent && (
                    <div className="mt-1 w-full text-[8px] sm:text-[10px] px-1 py-0.5 rounded truncate text-white shadow-sm" style={{ backgroundColor: design.accentColor }}>
                        {hasEvent}
                    </div>
                )}
            </div>
        );
    }

    // Estilo del contenedor: IMPORTANTE - Aspect Ratio fijo para impresión
    const containerStyle = {
        fontFamily: design.fontFamily.includes(' ') ? design.fontFamily : 'sans-serif',
        backgroundColor: design.bgColor,
        backgroundImage: (design.imagePosition === 'cover' && bgImage) ? `url(${bgImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        height: '100%', 
        width: '100%',
        position: 'relative' // Necesario para stickers absolutos
    };

    let flexClass = 'flex-col';
    if (design.imagePosition === 'left') flexClass = 'flex-row';
    if (design.imagePosition === 'right') flexClass = 'flex-row-reverse';

    return (
        <div className={`bg-white relative overflow-hidden flex ${flexClass}`} style={containerStyle}>
             
             {design.imagePosition !== 'cover' && bgImage && (
                 <div 
                    className={`bg-cover bg-center ${design.imagePosition === 'top' ? 'w-full h-40 flex-shrink-0' : 'w-1/3 min-h-full flex-shrink-0'}`} 
                    style={{ backgroundImage: `url(${bgImage})`, WebkitPrintColorAdjust: 'exact' }} 
                 />
             )}

             {design.imagePosition === 'cover' && (
                <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundColor: design.overlayColor, opacity: design.overlayOpacity }} />
             )}

             <div className="flex-1 p-6 sm:p-8 flex flex-col z-10 relative h-full justify-center"> 
                 <div className="flex justify-between items-end mb-4 border-b border-black/5 pb-2 shrink-0">
                    <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight" style={{ color: design.textColor }}>
                        {monthNames[month]} 
                    </h2>
                    <span className="text-xl sm:text-3xl opacity-50 font-light" style={{ color: design.textColor }}>{year}</span>
                 </div>
                 
                 <div className="grid grid-cols-7 mb-1 shrink-0">
                    {daysOfWeek.map((dayName, i) => (
                        <div key={i} className="text-center font-bold text-[10px] sm:text-xs uppercase tracking-widest opacity-60" style={{ color: design.textColor }}>{dayName}</div>
                    ))}
                 </div>

                 <div className="flex-1">
                     <div className={`grid grid-cols-7 gap-1 h-full content-start`}>
                        {days}
                     </div>
                 </div>

                 {/* STICKERS EN IMPRESIÓN */}
                 {/* Al renderizar en el mismo contenedor con el mismo aspect-ratio, las coordenadas % coincidirán */}
                 {isPrintMode && currentMonthStickers.map(sticker => (
                    <div
                        key={sticker.id}
                        className="absolute z-50"
                        style={{ 
                            left: `${sticker.x}%`, 
                            top: `${sticker.y}%`, 
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none'
                        }}
                    >
                        {sticker.type === 'image' ? (
                            <img src={sticker.content} alt="sticker" className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                        ) : (
                            <span style={{ fontSize: '2rem' }}>{sticker.content}</span>
                        )}
                    </div>
                 ))}
             </div>
        </div>
    );
};


// --- APP PRINCIPAL ---

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // -- ESTADOS --
  const [design, setDesign] = useState({
    bgImage: '',
    imagePosition: 'cover',
    bgColor: '#ffffff',
    overlayColor: '#ffffff',
    overlayOpacity: 0.9,
    fontFamily: "'Playfair Display', serif",
    accentColor: '#f472b6',
    textColor: '#334155',
    layoutStyle: 'cards',
  });

  const [monthImages, setMonthImages] = useState({});
  const [events, setEvents] = useState({});
  const [stickers, setStickers] = useState([]);
  const [customStickers, setCustomStickers] = useState([]); 
  const [templates, setTemplates] = useState([]);

  const [activeTab, setActiveTab] = useState('style'); 
  const [zoomLevel, setZoomLevel] = useState(0.7);
  
  const [selectedDay, setSelectedDay] = useState(null);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [noteText, setNoteText] = useState("");

  const [draggedSticker, setDraggedSticker] = useState(null);
  const [selectedStickerId, setSelectedStickerId] = useState(null); 
  const calendarContainerRef = useRef(null);

  // Referencia para resetear inputs de archivo
  const fileInputRefGlobal = useRef(null);
  const fileInputRefMonth = useRef(null);

  useEffect(() => {
      try {
        const saved = localStorage.getItem('aesthetic_calendar_final_v3');
        if (saved) {
            const parsed = JSON.parse(saved);
            setTemplates(parsed);
        }
      } catch (e) { console.error("Error cargando", e); }
  }, []);

  // --- HANDLERS ---
  const changeMonth = (inc) => {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + inc, 1));
      setSelectedStickerId(null); 
  };

  const handleDayClick = (day) => {
      const key = `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`;
      setSelectedDay(key);
      setNoteText(events[key] || "");
      setIsNoteModalOpen(true);
  };

  const saveNote = () => {
      setEvents({ ...events, [selectedDay]: noteText });
      setIsNoteModalOpen(false);
  };

  const deleteNote = () => {
      const newEv = { ...events };
      delete newEv[selectedDay];
      setEvents(newEv);
      setIsNoteModalOpen(false);
  };

  // FIX: Reset value para permitir re-subir la misma imagen si es necesario
  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
          if (type === 'global') {
              setDesign(prev => ({ ...prev, bgImage: reader.result }));
          } else {
              // Usar fecha actual, no del estado anterior closure
              const key = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
              setMonthImages(prev => ({ ...prev, [key]: reader.result }));
          }
      };
      reader.readAsDataURL(file);
    }
    // Limpiar input para detectar cambios futuros
    e.target.value = null;
  };

  const clearImage = (type) => {
      if (type === 'global') {
          setDesign(prev => ({ ...prev, bgImage: '' }));
      } else {
          const key = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
          const newImages = { ...monthImages };
          delete newImages[key];
          setMonthImages(newImages);
      }
  };

  const handleCustomSticker = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setCustomStickers(prev => [...prev, reader.result]);
        reader.readAsDataURL(file);
      }
      e.target.value = null;
  };

  const addSticker = (content, type = 'emoji') => {
      const newSticker = { 
          id: Date.now() + Math.random(), 
          content, 
          type, 
          x: 50, 
          y: 50,
          month: currentDate.getMonth(), 
          year: currentDate.getFullYear()
      };
      setStickers([...stickers, newSticker]);
      setSelectedStickerId(newSticker.id);
  };

  const deleteSelectedSticker = () => {
      if (selectedStickerId) {
          setStickers(stickers.filter(s => s.id !== selectedStickerId));
          setSelectedStickerId(null);
      }
  };

  // Drag logic
  const handleContainerMouseMove = (e) => {
      if (!draggedSticker || !calendarContainerRef.current) return;
      e.preventDefault();
      const rect = calendarContainerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setStickers(prev => prev.map(s => s.id === draggedSticker.id ? { ...s, x, y } : s));
  };

  const handleContainerMouseUp = () => setDraggedSticker(null);
  
  const onStickerMouseDown = (e, id) => { 
      e.stopPropagation(); 
      setDraggedSticker({ id }); 
      setSelectedStickerId(id); 
  };

  const saveCurrentTemplate = () => {
      const name = prompt("Nombre para este diseño:");
      if (!name) return;
      const newTemp = { id: Date.now(), name, design, stickers, events, customStickers, monthImages };
      const updatedList = [...templates, newTemp];
      setTemplates(updatedList);
      localStorage.setItem('aesthetic_calendar_final_v3', JSON.stringify(updatedList));
      alert("¡Diseño guardado!");
  };

  const loadTemplate = (t) => {
      setDesign(t.design);
      setStickers(t.stickers || []);
      setEvents(t.events || {});
      setCustomStickers(t.customStickers || []);
      setMonthImages(t.monthImages || {});
  };

  const deleteTemplate = (id) => {
      if(!confirm("¿Borrar este diseño?")) return;
      const updated = templates.filter(t => t.id !== id);
      setTemplates(updated);
      localStorage.setItem('aesthetic_calendar_final_v3', JSON.stringify(updated));
  };

  const printFullYear = () => {
      setTimeout(() => {
          window.print();
      }, 300);
  };

  const visibleStickers = stickers.filter(s => 
      s.month === currentDate.getMonth() && s.year === currentDate.getFullYear()
  );

  const getBgImageForMonth = (y, m) => {
      const key = `${y}-${m}`;
      return monthImages[key] || design.bgImage;
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col lg:flex-row h-screen overflow-hidden">
       <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Caveat:wght@400..700&family=Dancing+Script:wght@400..700&family=Indie+Flower&family=Lobster&family=Pacifico&family=Permanent+Marker&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Quicksand:wght@300..700&display=swap');
          
          @media print {
             @page { margin: 0; size: landscape; }
             html, body { height: 100%; width: 100%; margin: 0; padding: 0; background: white; }
             body * { visibility: hidden; }
             
             #print-container, #print-container * { visibility: visible; }
             #print-container { position: absolute; left: 0; top: 0; width: 100%; }
             
             .page-break { 
                 page-break-after: always; 
                 height: 100vh; 
                 width: 100vw; 
                 overflow: hidden; 
                 display: flex; 
                 align-items: center; 
                 justify-content: center; 
                 padding: 0;
             }
             
             /* Contenedor de impresión con Aspect Ratio fijo idéntico al del editor */
             .calendar-print-wrapper {
                 width: 95vw;
                 /* Aspect Ratio 1.414 (A4 Landscape) */
                 aspect-ratio: 1.414 / 1;
                 /* Asegurar que no se salga de la hoja */
                 max-height: 95vh;
                 display: flex;
                 box-shadow: none;
                 margin: auto;
             }
          }
       `}</style>

       {/* --- HIDDEN PRINT CONTAINER --- */}
       <div id="print-container" className="fixed top-0 left-0 w-full hidden print:block">
           {Array.from({ length: 12 }).map((_, i) => (
               <div key={i} className="page-break">
                   <div className="calendar-print-wrapper">
                       <CalendarPage 
                          year={currentDate.getFullYear()} 
                          month={i} 
                          design={design} 
                          events={events} 
                          stickers={stickers} 
                          bgImage={getBgImageForMonth(currentDate.getFullYear(), i)} 
                          isPrintMode={true}
                       />
                   </div>
               </div>
           ))}
       </div>

       {/* --- BARRA LATERAL --- */}
       <div className={`w-full lg:w-96 bg-white shadow-xl flex flex-col h-full overflow-hidden z-20 print:hidden`}>
           <div className="p-4 border-b border-blue-50 bg-gradient-to-r from-blue-50 to-white flex items-center gap-2">
               <Heart className="text-rose-400 fill-rose-400" size={20} />
               <h1 className="font-bold text-slate-700">Calendar Studio - Para Ang</h1>
           </div>

           <div className="flex p-2 gap-1 bg-slate-50 border-b border-slate-100">
                {[{id:'style', l:'Diseño', i: Palette}, {id:'stickers', l:'Stickers', i: Smile}, {id:'save', l:'Guardar', i: Save}].map(t => (
                    <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex-1 py-2 rounded-lg text-xs font-bold flex flex-col items-center ${activeTab === t.id ? 'bg-white shadow text-blue-500' : 'text-slate-400 hover:text-slate-600'}`}>
                        <t.i size={16} className="mb-1"/> {t.l}
                    </button>
                ))}
           </div>

           <div className="flex-1 overflow-y-auto p-4 space-y-5">
                {activeTab === 'style' && (
                    <>
                        {/* Tipografía & Layout (Código igual, comprimido visualmente) */}
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Tipografía</label>
                            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto pr-1">
                                {fonts.map(f => ( <button key={f.name} onClick={() => setDesign({...design, fontFamily: f.value})} className={`px-3 py-2 text-left text-xs border rounded-lg truncate ${design.fontFamily === f.value ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-100'}`} style={{ fontFamily: f.value.includes(' ') ? f.value : 'inherit' }}>{f.name}</button> ))}
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Estilo Grid</label>
                            <div className="grid grid-cols-3 gap-2">
                                {layoutStyles.map(l => ( <button key={l.id} onClick={() => setDesign({...design, layoutStyle: l.id})} className={`p-2 text-[10px] font-bold border rounded-lg ${design.layoutStyle === l.id ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-100'}`}>{l.name}</button> ))}
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Posición Foto</label>
                            <div className="flex gap-2">
                                {['cover', 'top', 'left', 'right'].map(pos => ( <button key={pos} onClick={() => setDesign({...design, imagePosition: pos})} className={`flex-1 p-2 text-[10px] font-bold border rounded-lg capitalize ${design.imagePosition === pos ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-100'}`}>{pos === 'cover' ? 'Fondo' : pos}</button> ))}
                            </div>
                        </div>
                        
                        {/* GESTIÓN DE IMÁGENES */}
                        <div className="space-y-4 pt-2 border-t border-slate-100">
                             
                             {/* Global */}
                             <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                 <div className="flex justify-between items-center mb-2">
                                     <label className="text-xs font-bold text-slate-500 uppercase">Fondo General</label>
                                     {design.bgImage && (
                                         <button onClick={() => clearImage('global')} className="text-red-400 hover:text-red-600 p-1 bg-white rounded shadow-sm"><Trash2 size={12}/></button>
                                     )}
                                 </div>
                                 <label className="flex items-center justify-center w-full p-2 bg-white border border-dashed border-blue-200 rounded-lg cursor-pointer hover:border-blue-400 text-blue-500 text-xs font-bold transition-colors">
                                     <Upload size={14} className="mr-2"/> {design.bgImage ? 'Cambiar General' : 'Subir General'}
                                     <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'global')} ref={fileInputRefGlobal} />
                                 </label>
                             </div>

                             {/* Mensual */}
                             <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                                 <div className="flex justify-between items-center mb-2">
                                     <label className="text-xs font-bold text-blue-600 uppercase">Fondo {monthNames[currentDate.getMonth()]}</label>
                                     {monthImages[`${currentDate.getFullYear()}-${currentDate.getMonth()}`] && (
                                         <button onClick={() => clearImage('month')} className="text-red-400 hover:text-red-600 p-1 bg-white rounded shadow-sm"><Trash2 size={12}/></button>
                                     )}
                                 </div>
                                 <label className="flex items-center justify-center w-full p-2 bg-white border border-dashed border-blue-300 rounded-lg cursor-pointer hover:border-blue-500 text-blue-600 text-xs font-bold transition-colors">
                                     <ImageIcon size={14} className="mr-2"/> 
                                     {monthImages[`${currentDate.getFullYear()}-${currentDate.getMonth()}`] ? 'Cambiar Mensual' : 'Subir Foto Mes'}
                                     {/* Key is crucial here to force re-render if month changes but input stays mounted */}
                                     <input key={`input-${currentDate.getMonth()}`} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'month')} ref={fileInputRefMonth} />
                                 </label>
                             </div>

                             {/* Colores */}
                             <div className="flex justify-between gap-2 pt-2">
                                 <div className="flex items-center gap-2 border p-1 rounded-lg">
                                     <input type="color" value={design.bgColor} onChange={(e) => setDesign({...design, bgColor: e.target.value})} className="w-6 h-6 rounded cursor-pointer border-0 p-0" />
                                     <span className="text-[10px] font-bold text-slate-400 uppercase">Fondo</span>
                                 </div>
                                 <div className="flex items-center gap-2 border p-1 rounded-lg">
                                     <input type="color" value={design.accentColor} onChange={(e) => setDesign({...design, accentColor: e.target.value})} className="w-6 h-6 rounded cursor-pointer border-0 p-0" />
                                     <span className="text-[10px] font-bold text-slate-400 uppercase">Acento</span>
                                 </div>
                             </div>
                        </div>
                    </>
                )}

                {activeTab === 'stickers' && (
                    <div className="space-y-6">
                         <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl">
                             <Button onClick={deleteSelectedSticker} variant="danger" className="w-full text-xs" disabled={!selectedStickerId}>
                                <Trash2 size={14}/> {selectedStickerId ? 'Borrar Sticker Seleccionado' : 'Selecciona un sticker'}
                             </Button>
                         </div>

                         <label className="flex items-center justify-center w-full p-2 bg-blue-50 border border-blue-100 rounded-xl cursor-pointer hover:bg-blue-100 text-blue-600 text-xs font-bold transition-colors">
                             <Upload size={14} className="mr-2"/> Crear Sticker Foto
                             <input type="file" accept="image/*" className="hidden" onChange={handleCustomSticker} />
                         </label>

                         <div className="grid grid-cols-5 gap-3">
                             {stickerPack.map((s, i) => (
                                 <button key={i} onClick={() => addSticker(s)} className="text-2xl hover:scale-125 transition-transform">{s}</button>
                             ))}
                         </div>
                    </div>
                )}

                {activeTab === 'save' && (
                    <div className="space-y-4">
                        <Button onClick={saveCurrentTemplate} className="w-full bg-slate-800 hover:bg-slate-900"><Save size={16} /> Guardar Diseño Nuevo</Button>
                        <div className="mt-4 space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Diseños Guardados</label>
                            {templates.map(t => (
                                <div key={t.id} className="flex items-center justify-between p-2 border rounded-xl bg-slate-50">
                                    <span className="text-xs font-medium truncate w-24">{t.name}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => loadTemplate(t)} className="text-xs font-bold text-blue-500 hover:underline">Cargar</button>
                                        <button onClick={() => deleteTemplate(t.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={14}/></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
           </div>

           <div className="p-4 border-t border-slate-100 bg-slate-50">
               <Button onClick={printFullYear} className="w-full" variant="primary">
                   <Printer size={16} /> Imprimir 12 Meses
               </Button>
           </div>
       </div>

       {/* --- AREA DE TRABAJO --- */}
       <div 
         className="flex-1 bg-slate-200 overflow-hidden flex flex-col items-center justify-center relative print:hidden"
         onMouseMove={handleContainerMouseMove}
         onMouseUp={handleContainerMouseUp}
         onClick={() => setSelectedStickerId(null)}
       >
           <div className="absolute top-4 right-4 z-50 flex gap-2 bg-white p-2 rounded-xl shadow-md">
               <button onClick={() => setZoomLevel(Math.max(0.4, zoomLevel - 0.1))} className="p-2 hover:bg-slate-100 rounded-lg"><ZoomOut size={18}/></button>
               <span className="text-xs font-bold flex items-center min-w-[30px] justify-center">{Math.round(zoomLevel * 100)}%</span>
               <button onClick={() => setZoomLevel(Math.min(1.5, zoomLevel + 0.1))} className="p-2 hover:bg-slate-100 rounded-lg"><ZoomIn size={18}/></button>
           </div>

           <div 
             ref={calendarContainerRef}
             className="bg-white shadow-2xl relative transition-transform duration-200 ease-out origin-center select-none"
             style={{
                 width: '1123px',  // A4 Landscape 96dpi aprox
                 height: '794px',
                 transform: `scale(${zoomLevel})`,
                 borderRadius: '2px',
                 boxShadow: '0 0 50px rgba(0,0,0,0.1)'
             }}
           >
                <CalendarPage 
                    year={currentDate.getFullYear()} 
                    month={currentDate.getMonth()}
                    design={design}
                    events={events}
                    stickers={[]} 
                    bgImage={getBgImageForMonth(currentDate.getFullYear(), currentDate.getMonth())}
                    onDayClick={handleDayClick}
                    isPrintMode={false}
                />

                {visibleStickers.map(sticker => (
                    <div
                        key={sticker.id}
                        onMouseDown={(e) => onStickerMouseDown(e, sticker.id)}
                        className={`absolute cursor-move z-50 hover:scale-110 transition-transform active:scale-95 ${selectedStickerId === sticker.id ? 'ring-2 ring-blue-500 rounded-lg p-1 border-dashed border-2 border-blue-300' : ''}`}
                        style={{ 
                            left: `${sticker.x}%`, 
                            top: `${sticker.y}%`, 
                            transform: 'translate(-50%, -50%)',
                        }}
                    >
                        {sticker.type === 'image' ? (
                            <img src={sticker.content} alt="sticker" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm pointer-events-none" />
                        ) : (
                            <span style={{ fontSize: '2.5rem' }} className="pointer-events-none">{sticker.content}</span>
                        )}
                    </div>
                ))}

                <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-40">
                    <button onClick={() => changeMonth(-1)} className="p-3 bg-white/90 shadow-lg rounded-full text-slate-700 hover:scale-110 transition-transform backdrop-blur-sm"><ChevronLeft /></button>
                </div>
                <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-40">
                    <button onClick={() => changeMonth(1)} className="p-3 bg-white/90 shadow-lg rounded-full text-slate-700 hover:scale-110 transition-transform backdrop-blur-sm"><ChevronRight /></button>
                </div>
           </div>
       </div>

       <Modal isOpen={isNoteModalOpen} onClose={() => setIsNoteModalOpen(false)} title="Nota del Día">
            <textarea 
                className="w-full h-32 p-3 border rounded-xl resize-none focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Escribe algo especial..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
            />
            <div className="flex justify-end gap-2 mt-4">
                {events[selectedDay] && <Button onClick={deleteNote} variant="danger">Borrar</Button>}
                <Button onClick={saveNote}>Guardar Nota</Button>
            </div>
       </Modal>
    </div>
  );
}