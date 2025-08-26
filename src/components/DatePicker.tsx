import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selectedDate, onChange }) => {
  return (
    <div aria-label="Date picker">
      <DatePicker selected={selectedDate} onChange={onChange} className="border p-2 rounded-lg w-full" />
    </div>
  );
};

export default CustomDatePicker;
