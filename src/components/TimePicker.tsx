import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment | null;
  onChange: (time: moment.Moment | null) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return (
    <div aria-label="Time picker">
      <TimePicker value={value} onChange={onChange} className="border p-2 rounded-lg w-full" />
    </div>
  );
};

export default CustomTimePicker;
