import { useState, useEffect } from "react";
import PageLayout from "../components/layout/PageLayout";
import Container from "../components/ui/Container";
import {
  AppointmentsHistoryHeader,
  AppointmentsList,
  AppointmentsTabs,
  RescheduleReviewModal,
} from "../components/appointmentsHistory";
import { PATIENT_APPOINTMENTS } from "../constants/patientAppointments";
import styles from "./AppointmentsHistoryPage.module.css";

const AppointmentsHistoryPage = () => {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewApt, setReviewApt] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setAppointments(PATIENT_APPOINTMENTS);
      setIsLoading(false);
    };

    fetchAppointments();
  }, []);

  const handleAccept = () => {
    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === reviewApt.id
          ? { ...appointment, state: "CONFIRMED" }
          : appointment,
      ),
    );
    setReviewApt(null);
  };

  const handleReject = () => {
    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === reviewApt.id
          ? { ...appointment, state: "CANCELED" }
          : appointment,
      ),
    );
    setReviewApt(null);
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const isPast = appointment.state === "DONE" || appointment.state === "CANCELED";
    return activeTab === "upcoming" ? !isPast : isPast;
  });

  return (
    <PageLayout>
      <Container>
        <main id="main-content" className={styles.content}>
          <AppointmentsHistoryHeader />
          <AppointmentsTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <div
            role="tabpanel"
            aria-live="polite"
            aria-label={activeTab === "upcoming" ? "Citas próximas" : "Citas pasadas"}
          >
            <AppointmentsList
              isLoading={isLoading}
              appointments={filteredAppointments}
              activeTab={activeTab}
              onReviewClick={setReviewApt}
            />
          </div>
        </main>
      </Container>

      <RescheduleReviewModal
        appointment={reviewApt}
        onAccept={handleAccept}
        onReject={handleReject}
        onLater={() => setReviewApt(null)}
      />
    </PageLayout>
  );
};

export default AppointmentsHistoryPage;
