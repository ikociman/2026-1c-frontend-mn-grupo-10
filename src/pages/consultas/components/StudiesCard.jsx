import { useState, useRef } from 'react';
import { FileText, FilePlus, Download, Trash2 } from 'lucide-react';
import styles from './StudiesCard.module.css';

export default function StudiesCard({initialFiles = []}) {
  // 1. Estado inicial simulando los archivos que ya vienen de la BD
  const [files, setFiles] = useState(initialFiles);

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // Evita que el navegador abra el archivo por defecto (ej. visor de PDFs)
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    // Capturamos los archivos soltados
    const droppedFiles = Array.from(e.dataTransfer.files);
    
    // Los agregamos al estado (en un caso real, aquí harías el POST al backend)
    if (droppedFiles.length > 0) {
      const newFiles = droppedFiles.map(file => ({
        name: file.name,
        id: Math.random().toString(36).substring(7), // Generamos un ID temporal
        fileObj: file // Guardamos el objeto File real por si necesitas subirlo
      }));
      
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  // --- MANEJADORES DE CLIC Y BORRADO ---

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length > 0) {
      const newFiles = selectedFiles.map(file => ({
        name: file.name,
        id: Math.random().toString(36).substring(7),
        fileObj: file
      }));
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleDelete = (idToRemove) => {
    // Filtramos el array para quitar el que coincide con el ID
    setFiles(prev => prev.filter(file => file.id !== idToRemove));
  };

  return (
    <>
    <div 
      className={`${styles.card} ${isDragging ? styles.dragActive : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}>
      <div className={styles.cardHeaderSpaceBetween}>
        <h3 className={styles.cardTitle}>
          <FileText size={18} className={styles.iconPrimary} />
          ESTUDIOS Y ÓRDENES
        </h3>
        
        {/* Input oculto para subir archivos haciendo clic */}
        <input 
          type="file"
          multiple
          ref={fileInputRef}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
        
        {/* Al hacer clic en el ícono, disparamos el clic del input oculto */}
        <button 
          type="button" 
          className={styles.iconBtn}
          onClick={() => fileInputRef.current?.click()}
          title="Subir archivo"
        >
          <FilePlus size={18} />
        </button>
      </div>
      
      <div className={styles.fileList}>
        {files.length === 0 ? (
          <div className={styles.emptyStateText}>
            Arrastra archivos aquí o haz clic en el +
          </div>
        ) : (
          files.map((file) => (
            <div key={file.id} className={styles.fileItem}>
              <div className={styles.fileName}>
                <FileText size={16} className={styles.iconMuted} />
                <span>{file.name}</span>
              </div>
              <div className={styles.fileActions}>
                <button type="button" className={styles.iconBtn} title="Descargar">
                  <Download size={16} />
                </button>
                {/* Disparamos el borrado pasando el ID del archivo */}
                <button 
                  type="button" 
                  className={styles.iconBtnTrash} 
                  onClick={() => handleDelete(file.id)}
                  title="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
</>
  );
}