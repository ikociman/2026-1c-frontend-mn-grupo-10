import React, { useState, useMemo } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import styles from "./availabilitiesCalendar.module.css";

const DAYS_MAP = {
    "Domingo": 0,
    "Lunes": 1,
    "Martes": 2,
    "Miércoles": 3,
    "Jueves": 4,
    "Viernes": 5,
    "Sábado": 6
};

export default function AvailabilitiesCalendarView({ availability }) {
    const [viewData, setViewData] = useState(null);

    const getExactDateString = (targetDayOfWeek, mondayBaseDate) => {
        if (!mondayBaseDate) return null;

        const resultDate = new Date(mondayBaseDate.getTime());
        const startDayOfWeek = resultDate.getDay(); // Debería ser 1 (Lunes)

        let distance = targetDayOfWeek - startDayOfWeek;
        resultDate.setDate(resultDate.getDate() + distance);

        const year = resultDate.getFullYear();
        const month = String(resultDate.getMonth() + 1).padStart(2, "0");
        const day = String(resultDate.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const events = useMemo(() => {
        const gridEvents = [];

        if (!availability || !Array.isArray(availability) || !viewData) return [];

        const today = new Date();
        let isLookingAtCurrentPeriod = false;
        let mondayBase = null;

        if (viewData.type === "timeGridWeek") {

            // VISTA SEMANAL: Filtramos con margen seguro de 4 horas
            const safeStart = viewData.start + (4 * 60 * 60 * 1000);
            const safeEnd = viewData.end - (4 * 60 * 60 * 1000);
            const todayTime = today.getTime();

            isLookingAtCurrentPeriod = todayTime >= safeStart && todayTime <= safeEnd;

            mondayBase = viewData.calendarStart;
        } else if (viewData.type === "dayGridMonth")
        {
            // VISTA MENSUAL: Validamos que coincida el mes y el año actual
            isLookingAtCurrentPeriod =
                viewData.currentMonth === today.getMonth() &&
                viewData.currentYear === today.getFullYear();

            const currentDay = today.getDay();
            const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
            const absoluteMonday = new Date(today);
            absoluteMonday.setDate(today.getDate() + distanceToMonday);
            absoluteMonday.setHours(0, 0, 0, 0);

            mondayBase = absoluteMonday;
        }

        // Si se cambia de período, limpiamos por completo
        if (!isLookingAtCurrentPeriod || !mondayBase) {
            return [];
        }

        availability.forEach((dayGroup) => {
            const dayNum = DAYS_MAP[dayGroup.dia];

            if (dayNum !== undefined && dayGroup.bloques && Array.isArray(dayGroup.bloques)) {
                const exactDateStr = getExactDateString(dayNum, mondayBase);

                if (exactDateStr) {
                    dayGroup.bloques.forEach((bloque) => {
                        if (!bloque.hora || !bloque.hora.includes(" - ")) return;

                        const [startTime, endTime] = bloque.hora.split(" - ");

                        gridEvents.push({
                            id: bloque.id,
                            title: `${bloque.lugar} (${bloque.tipo})`,
                            start: `${exactDateStr}T${startTime}:00`,
                            end: `${exactDateStr}T${endTime}:00`,
                            backgroundColor: bloque.tipo === "Presencial" ? "#eff6ff" : "#f0fdfa",
                            textColor: bloque.tipo === "Presencial" ? "#1d4ed8" : "#0d9488",
                            borderColor: bloque.tipo === "Presencial" ? "#bfdbfe" : "#99f6e4",
                        });
                    });
                }
            }
        });

        return gridEvents;
    }, [availability, viewData]);

    const handleDatesSet = (dateInfo) => {
        setViewData({
            type: dateInfo.view.type,
            start: dateInfo.start.getTime(),
            end: dateInfo.end.getTime(),
            calendarStart: dateInfo.view.activeStart,
            currentMonth: dateInfo.view.currentStart.getMonth(),
            currentYear: dateInfo.view.currentStart.getFullYear()
        });
    };

    return (
        <div className={styles.calendarCard}>
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin]}
                initialView="timeGridWeek"
                locale="es"
                firstDay={1}
                headerToolbar={{
                    left: "prev,next today",
                    center: "title",
                    right: "timeGridWeek,dayGridMonth"
                }}
                events={events}
                datesSet={handleDatesSet}
                slotMinTime="07:00:00"
                slotMaxTime="21:00:00"
                allDaySlot={false}
                height="auto"
            />
        </div>
    );
}