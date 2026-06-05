import { 
  ArrowLeft, History, Calendar, Stethoscope, Activity, 
  List, Mic, Plus, FileText, Download, Trash2, Pill, FilePlus 
} from 'lucide-react';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import styles from './ConsultationPage.module.css';
import Container from '../components/ui/Container';

const ConsultationPage = () => {
  return (
    <div className={styles.appContainer}>
      <Header />
      <Container>
      <main className={styles.mainContent}>
        {/* Barra superior de navegación y estado */}
        <div className={styles.topBar}>
          <button type="button" className={styles.backBtn}>
            <ArrowLeft size={16} />
            Volver a Turnos
          </button>
          
          <div className={styles.statusContainer}>
            <span className={styles.statusLabel}>ESTADO DEL TURNO</span>
            <div className={styles.statusBadge}>
              <span className={styles.dot}></span>
              En Consulta
            </div>
          </div>
        </div>

        {/* Grilla principal de dos columnas */}
        <div className={styles.gridContainer}>
          
          {/* COLUMNA IZQUIERDA: Datos del Paciente y Turno */}
          <div className={styles.leftColumn}>
            
            {/* Tarjeta 1: Paciente */}
            <div className={styles.card}>
              <div className={styles.patientHeader}>
                <div className={styles.avatar}>ML</div>
                <div className={styles.patientTitles}>
                  <h2>María López</h2>
                  <p>42 años • Femenino</p>
                </div>
              </div>
              
              <div className={styles.patientDetails}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>DNI</span>
                  <span className={styles.detailValue}>34.567.890</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Cobertura</span>
                  <span className={styles.healthInsuranceBadge}>OSDE 310</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Nro. Afiliado</span>
                  <span className={styles.detailValue}>042398124-01</span>
                </div>
              </div>
              
              <button type="button" className={styles.historyBtn}>
                <History size={16} />
                Ver Historia Completa
              </button>
            </div>

            {/* Tarjeta 2: Detalles del Turno */}
            <div className={styles.card}>
              <h3 className={styles.sectionSubtitle}>DETALLES DEL TURNO ACTUAL</h3>
              
              <div className={styles.turnInfoGroup}>
                <Calendar size={18} className={styles.iconMuted} />
                <div>
                  <p className={styles.infoTitle}>24 de Octubre, 2023</p>
                  <p className={styles.infoDesc}>14:30 hs • Presencial</p>
                </div>
              </div>
              
              <div className={styles.turnInfoGroup}>
                <Stethoscope size={18} className={styles.iconMuted} />
                <div>
                  <p className={styles.infoTitle}>Motivo de Consulta</p>
                  <p className={styles.infoDesc}>
                    Dolor abdominal agudo en el cuadrante superior derecho, acompañado de náuseas. Evolución de 48 horas.
                  </p>
                </div>
              </div>
            </div>
            
          </div>

          {/* COLUMNA DERECHA: Área de Trabajo */}
          <div className={styles.rightColumn}>
            
            {/* Tarjeta 3: Evolución Clínica */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>
                  <Activity size={20} className={styles.iconPrimary} />
                  Evolución Clínica
                </h3>
              </div>
              
              <textarea 
                className={styles.evolutionTextarea}
                placeholder="Ingrese las observaciones, examen físico y diagnóstico..."
              ></textarea>
              
              <div className={styles.editorToolbar}>
                <div className={styles.editorIcons}>
                  <button type="button" className={styles.iconBtn}><List size={18} /></button>
                  <button type="button" className={styles.iconBtn}><Mic size={18} /></button>
                </div>
                <button type="button" className={styles.saveBtn}>
                  Guardar Evolución
                </button>
              </div>

              <div className={styles.lastVisitSection}>
                <h4 className={styles.lastVisitTitle}>ÚLTIMA VISITA (HACE 3 MESES)</h4>
                <blockquote className={styles.lastVisitQuote}>
                  "Paciente acude a control de rutina. Laboratorio dentro de parámetros normales. Se indica continuar con dieta baja en sodio y actividad física regular."
                </blockquote>
              </div>
            </div>

            {/* Sub-grilla inferior para Recetas y Estudios */}
            <div className={styles.bottomGrid}>
              
              {/* Tarjeta 4: Recetas */}
              <div className={styles.card}>
                <div className={styles.cardHeaderSpaceBetween}>
                  <h3 className={styles.cardTitle}>
                    <Pill size={18} className={styles.iconPrimary} />
                    RECETAS
                  </h3>
                  <button type="button" className={styles.iconBtn}><Plus size={18} /></button>
                </div>
                
                <div className={styles.emptyStateDashed}>
                  <div className={styles.emptyStateIcon}><Plus size={20} /></div>
                  <p>No hay medicamentos recetados en esta consulta.</p>
                  <button type="button" className={styles.createTextBtn}>Crear nueva receta</button>
                </div>
              </div>

              {/* Tarjeta 5: Estudios y Órdenes */}
              <div className={styles.card}>
                <div className={styles.cardHeaderSpaceBetween}>
                  <h3 className={styles.cardTitle}>
                    <FileText size={18} className={styles.iconPrimary} />
                    ESTUDIOS Y ÓRDENES
                  </h3>
                  <button type="button" className={styles.iconBtn}><FilePlus size={18} /></button>
                </div>
                
                <div className={styles.fileList}>
                  <div className={styles.fileItem}>
                    <div className={styles.fileName}>
                      <FileText size={16} className={styles.iconMuted} />
                      <span>Orden_Ecografia_Abdo...</span>
                    </div>
                    <div className={styles.fileActions}>
                      <button type="button" className={styles.iconBtn}><Download size={16} /></button>
                      <button type="button" className={styles.iconBtn}><Trash2 size={16} /></button>
                    </div>
                  </div>
                  
                  <div className={styles.fileItem}>
                    <div className={styles.fileName}>
                      <FileText size={16} className={styles.iconMuted} />
                      <span>Laboratorio_Rutina.pdf</span>
                    </div>
                    <div className={styles.fileActions}>
                      <button type="button" className={styles.iconBtn}><Download size={16} /></button>
                      <button type="button" className={styles.iconBtn}><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </main>
    </Container>
    <Footer />
    </div>
  );
};

export default ConsultationPage;