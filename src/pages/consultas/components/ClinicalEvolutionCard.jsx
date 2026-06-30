import { useState, useRef} from 'react'
import { Activity, List, Mic } from 'lucide-react';
import styles from './ClinicalEvolutionCard.module.css';

export default function ClinicalEvolutionCard({obs = ""}) {

  //TODO: agregar que le llegue como variable desde la pagina las observaciones almacenadas en el backend

  // 1. Estados para manejar el texto y el proceso de guardado
  const [evolutionText, setEvolutionText] = useState(obs);
  const [isSaving, setIsSaving] = useState(false);
  
  // 2. Referencia para mantener el cursor en el textarea
  const textareaRef = useRef(null);

  // Lógica para el botón de lista
  const handleAddBullet = () => {
    setEvolutionText(prev => {
      const newText = prev.length > 0 ? `${prev}\n• ` : '• ';
      return newText;
    });
    
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleSaveEvolution = async () => {
    // Evitamos guardar si está vacío o solo tiene espacios
    if (!evolutionText.trim()) return;

    setIsSaving(true);

    try {
      // Aquí harás tu petición real a Node.js / MongoDB
      // const response = await fetch('/api/consultations/ID/evolution', {
      //   method: 'POST',
      //   body: JSON.stringify({ notes: evolutionText }),
      //   headers: { 'Content-Type': 'application/json' }
      // });
      
      // Simulamos la latencia de red (1.5 segundos)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Opcional: Mostrar una alerta de éxito o limpiar el texto
      console.log("Evolución guardada en la base de datos:", evolutionText);
      
    } catch (error) {
      console.error("Error al guardar la evolución:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>
          <Activity size={20} className={styles.iconPrimary} />
          Evolución Clínica
        </h3>
      </div>
      
      <textarea 
        ref={textareaRef}
        className={styles.evolutionTextarea}
        placeholder="Ingrese las observaciones, examen físico y diagnóstico..."
        value={evolutionText}
        onChange={(e) => setEvolutionText(e.target.value)}
        disabled={isSaving} // Se bloquea mientras guarda
      ></textarea>
      
      <div className={styles.editorToolbar}>
        <div className={styles.editorIcons}>
          <button 
            type="button" 
            className={styles.iconBtn}
            onClick={handleAddBullet}
            disabled={isSaving}
            title="Añadir viñeta"
          >
            <List size={18} />
          </button>
          
          <button 
            type="button" 
            className={styles.iconBtn}
            disabled={isSaving}
            title="Dictado por voz"
          >
            <Mic size={18} />
          </button>
        </div>
        
        <button 
          type="button" 
          className={styles.saveBtn}
          onClick={handleSaveEvolution}
          disabled={isSaving || !evolutionText.trim()} 
          style={{ 
            opacity: (isSaving || !evolutionText.trim()) ? 0.6 : 1,
            cursor: (isSaving || !evolutionText.trim()) ? 'not-allowed' : 'pointer'
          }}
        >
          {isSaving ? 'Guardando...' : 'Guardar Evolución'}
        </button>
      </div>

      <div className={styles.lastVisitSection}>
        <h4 className={styles.lastVisitTitle}>INFORMACIÓN DE LA ÚLTIMA VISITA</h4>
        <blockquote className={styles.lastVisitQuote}>
          "Acá aparecerian las observaciones del ultimo turno de este paciente."
        </blockquote>
      </div>
    </div>
  );
}