import React from 'react';

interface TimelineEvent {
  date: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <ul className="timeline">
      {events.map((event, index) => (
        <li key={index} className="mb-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                {index + 1}
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">{event.date}</h3>
              <p className="mt-1 text-sm text-gray-500">{event.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;