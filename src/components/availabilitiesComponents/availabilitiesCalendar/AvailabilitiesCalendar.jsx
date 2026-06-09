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
        const startDayOfWeek = resultDate.getDay();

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

        availability.forEach((dayGroup) => {
            let exactDateStr = null;

            if (dayGroup.fecha) {
                exactDateStr = dayGroup.fecha;
            } else {
                let mondayBase = null;
                if (viewData.type === "timeGridWeek") {
                    mondayBase = viewData.calendarStart;
                } else if (viewData.type === "dayGridMonth") {
                    const currentDay = today.getDay();
                    const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
                    const absoluteMonday = new Date(today);
                    absoluteMonday.setDate(today.getDate() + distanceToMonday);
                    mondayBase = absoluteMonday;
                }

                const dayNum = DAYS_MAP[dayGroup.dia];
                if (dayNum !== undefined) {
                    exactDateStr = getExactDateString(dayNum, mondayBase);
                }
            }

            if (exactDateStr && dayGroup.bloques && Array.isArray(dayGroup.bloques)) {

                if (viewData.type === "timeGridWeek") {
                    const itemTime = new Date(exactDateStr + "T12:00:00").getTime();
                    const safeStart = viewData.start + (4 * 60 * 60 * 1000);
                    const safeEnd = viewData.end - (4 * 60 * 60 * 1000);

                    if (itemTime < safeStart || itemTime > safeEnd) return;
                }

                if (viewData.type === "dayGridMonth") {
                    const [y, m] = exactDateStr.split("-").map(Number);
                    if (y !== viewData.currentYear || (m - 1) !== viewData.currentMonth) return;
                }

                dayGroup.bloques.forEach((bloque) => {
                    if (!bloque.hora || !bloque.hora.includes(" - ")) return;

                    const [startTime, endTime] = bloque.hora.split(" - ");

                    gridEvents.push({
                        id: `${dayGroup.id}-${bloque.id}`,
                        title: `${bloque.lugar} (${bloque.tipo})`,
                        start: `${exactDateStr}T${startTime}:00`,
                        end: `${exactDateStr}T${endTime}:00`,
                        backgroundColor: bloque.tipo === "Presencial" ? "#eff6ff" : "#f0fdfa",
                        textColor: bloque.tipo === "Presencial" ? "#1d4ed8" : "#0d9488",
                        borderColor: bloque.tipo === "Presencial" ? "#bfdbfe" : "#99f6e4",
                    });
                });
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