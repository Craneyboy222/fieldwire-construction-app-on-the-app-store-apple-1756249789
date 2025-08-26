import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

interface CalendarProps {
  events: any[];
}

const Calendar: React.FC<CalendarProps> = ({ events }) => {
  return (
    <div aria-label="Calendar view">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events}
        editable={true}
      />
    </div>
  );
};

export default Calendar;
