import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CustomTimePickerProps {
  value: string;
  onChange: (value: string) => void;
  timeFormat?: '12-hour' | '24-hour';
  className?: string;
}

export const CustomTimePicker = ({ value, onChange, timeFormat = '24-hour', className }: CustomTimePickerProps) => {
  const parseTime = (timeString: string) => {
    if (!timeString) return { hours: '', minutes: '', period: 'AM' };
    const [hours, minutes] = timeString.split(':');
    const hour24 = parseInt(hours || '0');
    const mins = minutes || '00';
    
    if (timeFormat === '12-hour') {
      const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
      const period = hour24 >= 12 ? 'PM' : 'AM';
      return { hours: hour12.toString(), minutes: mins, period };
    }
    
    return { hours: hours || '00', minutes: mins, period: 'AM' };
  };

  const formatTime = (hours: string, minutes: string, period: string) => {
    if (!hours || !minutes) return '';
    
    if (timeFormat === '12-hour') {
      let hour24 = parseInt(hours);
      if (period === 'PM' && hour24 !== 12) hour24 += 12;
      if (period === 'AM' && hour24 === 12) hour24 = 0;
      return `${hour24.toString().padStart(2, '0')}:${minutes}:00`;
    }
    
    return `${hours.padStart(2, '0')}:${minutes}:00`;
  };

  const { hours, minutes, period } = parseTime(value);

  const updateTime = (newHours?: string, newMinutes?: string, newPeriod?: string) => {
    const h = newHours || hours || '0';
    const m = newMinutes || minutes || '00';
    const p = newPeriod || period;
    if (h && m) {
      onChange(formatTime(h, m, p));
    }
  };

  const hourOptions = timeFormat === '12-hour' 
    ? Array.from({ length: 12 }, (_, i) => (i + 1).toString())
    : Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));

  const minuteOptions = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  return (
    <div className={`flex gap-2 ${className}`}>
      <Select value={hours} onValueChange={(value) => updateTime(value)}>
        <SelectTrigger className="glass-card">
          <SelectValue placeholder="Hour" />
        </SelectTrigger>
        <SelectContent>
          {hourOptions.map((hour) => (
            <SelectItem key={hour} value={hour}>{hour}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <Select value={minutes} onValueChange={(value) => updateTime(undefined, value)}>
        <SelectTrigger className="glass-card">
          <SelectValue placeholder="Min" />
        </SelectTrigger>
        <SelectContent>
          {minuteOptions.map((minute) => (
            <SelectItem key={minute} value={minute}>{minute}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {timeFormat === '12-hour' && (
        <Select value={period} onValueChange={(value) => updateTime(undefined, undefined, value)}>
          <SelectTrigger className="glass-card w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AM">AM</SelectItem>
            <SelectItem value="PM">PM</SelectItem>
          </SelectContent>
        </Select>
      )}
    </div>
  );
};