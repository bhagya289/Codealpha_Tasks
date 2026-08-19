import React, { useRef, useState, useEffect } from 'react';
import { PenTool, Eraser, Trash2, Download, Square, Circle, Sparkles, StickyNote } from 'lucide-react';

export const Whiteboard = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#6366F1');
  const [lineWidth, setLineWidth] = useState(4);
  const [tool, setTool] = useState('pen'); // pen, eraser
  const [stickyNotes, setStickyNotes] = useState([
    { id: 's1', text: '💡 Idea: Add AI voice transcription to tasks!', color: 'bg-amber-400/20 text-amber-200 border-amber-400/40', x: 50, y: 50 },
    { id: 's2', text: '⚡ Focus: Ensure 60FPS Framer Motion drag animations', color: 'bg-purple-400/20 text-purple-200 border-purple-400/40', x: 280, y: 50 }
  ]);
  const [newNoteText, setNewNoteText] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 500;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    ctx.strokeStyle = tool === 'eraser' ? '#0F172A' : color;
    ctx.lineWidth = tool === 'eraser' ? lineWidth * 4 : lineWidth;
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'zensprint-whiteboard.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const addStickyNote = () => {
    if (!newNoteText.trim()) return;
    setStickyNotes(prev => [
      ...prev,
      {
        id: `s_${Date.now()}`,
        text: newNoteText,
        color: 'bg-indigo-400/20 text-indigo-200 border-indigo-400/40',
        x: Math.floor(Math.random() * 300) + 50,
        y: Math.floor(Math.random() * 200) + 100
      }
    ]);
    setNewNoteText('');
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 glass-panel rounded-2xl border border-slate-800/80">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTool('pen')}
            className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              tool === 'pen' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <PenTool className="w-4 h-4" /> Pen
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              tool === 'eraser' ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Eraser className="w-4 h-4" /> Eraser
          </button>

          {/* Color Palettes */}
          <div className="flex items-center gap-2 pl-3 border-l border-slate-700">
            {['#6366F1', '#A855F7', '#06B6D4', '#22C55E', '#EC4899', '#FFFFFF'].map(c => (
              <button
                key={c}
                onClick={() => { setColor(c); setTool('pen'); }}
                className={`w-6 h-6 rounded-full border-2 transition-all ${color === c && tool === 'pen' ? 'scale-125 border-white shadow-md' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
            <input
              type="text"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Sticky note idea..."
              className="bg-transparent text-white focus:outline-none w-36"
            />
            <button onClick={addStickyNote} className="text-amber-400 font-bold flex items-center gap-1">
              <StickyNote className="w-3.5 h-3.5" /> Note
            </button>
          </div>

          <button onClick={clearCanvas} className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600/20 text-slate-400 hover:text-rose-300 border border-slate-700 text-xs font-bold transition-all">
            <Trash2 className="w-4 h-4" />
          </button>
          <button onClick={downloadCanvas} className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 shadow-md shadow-indigo-600/30 transition-all">
            <Download className="w-4 h-4" /> Export PNG
          </button>
        </div>
      </div>

      {/* Canvas Area with Floating Sticky Notes */}
      <div className="relative glass-panel rounded-3xl border border-slate-800 overflow-hidden min-h-[500px]">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="w-full h-full cursor-crosshair bg-slate-950/90"
        />

        {/* Floating Sticky Notes Overlay */}
        <div className="absolute inset-0 pointer-events-none p-4">
          {stickyNotes.map(n => (
            <div
              key={n.id}
              className={`absolute pointer-events-auto p-4 rounded-2xl backdrop-blur-md border shadow-xl w-60 ${n.color}`}
              style={{ left: n.x, top: n.y }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest">Sticky Note</span>
                <button
                  onClick={() => setStickyNotes(prev => prev.filter(x => x.id !== n.id))}
                  className="text-xs opacity-60 hover:opacity-100"
                >
                  ×
                </button>
              </div>
              <p className="text-xs font-medium leading-relaxed">{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
