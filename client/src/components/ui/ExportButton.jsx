import React, { useState, useRef, useEffect } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * @typedef {Object} ExportButtonProps
 * @property {function} onExportCSV
 * @property {function} onExportPDF
 * @property {boolean} [loading=false]
 * @property {string} [className]
 */

const ExportButton = ({
  onExportCSV,
  onExportPDF,
  loading = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = (type) => {
    setIsOpen(false);
    if (type === 'csv' && onExportCSV) onExportCSV();
    if (type === 'pdf' && onExportPDF) onExportPDF();
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-white text-text font-medium hover:bg-surface-hover transition-colors disabled:opacity-50"
      >
        {loading ? (
          <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          <Download size={18} />
        )}
        <span className="text-sm">Export</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-20 top-full mt-2 right-0 min-w-[160px] bg-white rounded-xl shadow-lg border border-border py-1 overflow-hidden"
          >
            <button
              onClick={() => handleExport('csv')}
              className="w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-surface-hover transition-colors text-text"
            >
              <FileSpreadsheet size={16} className="text-emerald-600" />
              Export as CSV
            </button>
            <button
              onClick={() => handleExport('pdf')}
              className="w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-surface-hover transition-colors text-text"
            >
              <FileText size={16} className="text-red-500" />
              Export as PDF
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExportButton;
