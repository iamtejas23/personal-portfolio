import React, { useEffect, useRef } from 'react';
import { TbDownload, TbX } from 'react-icons/tb';
import resume from '../../assets/TejasManeResume.pdf';
import './ResumeViewer.css';

const ResumeViewer = ({ open, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return undefined;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog.close();
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      className="resume-dialog"
      aria-label="Tejas Mane's resume"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="resume-inner">
        <div className="resume-bar">
          <span>Resume</span>
          <a href={resume} download="Tejas-Mane-Resume.pdf" className="resume-action">
            <TbDownload aria-hidden="true" /> Download
          </a>
          <button type="button" className="resume-action" onClick={onClose} aria-label="Close resume">
            <TbX aria-hidden="true" />
          </button>
        </div>
        <iframe src={resume} title="Tejas Mane's resume" />
      </div>
    </dialog>
  );
};

export default ResumeViewer;
