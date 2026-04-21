import { X, Clock } from 'lucide-react';
import { useState } from 'react';

interface TimePickerPopupProps {
  onClose: () => void;
  onSelectTime: (time: string) => void;
}

export function TimePickerPopup({ onClose, onSelectTime }: TimePickerPopupProps) {
  const [selectedDate, setSelectedDate] = useState<string>('vandaag');
  const [selectedTime, setSelectedTime] = useState<string>('');

  // Generate time slots from 11:00 to 22:00 in 15-minute intervals
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 11; hour <= 22; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        if (hour === 22 && minute > 0) break; // Stop at 22:00
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleConfirm = () => {
    if (selectedTime) {
      const dateLabel = selectedDate === 'vandaag' ? 'Vandaag' : 'Morgen';
      onSelectTime(`${dateLabel}, ${selectedTime}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Popup */}
      <div className="relative bg-white rounded-t-2xl md:rounded-2xl w-full md:max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Kies bezorgtijd</h2>
          <button
            onClick={onClose}
            className="hover:bg-gray-100 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Date Selection */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex gap-3">
            <button
              onClick={() => setSelectedDate('vandaag')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                selectedDate === 'vandaag'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Vandaag
            </button>
            <button
              onClick={() => setSelectedDate('morgen')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                selectedDate === 'morgen'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Morgen
            </button>
          </div>
        </div>

        {/* Time Slots */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                  selectedTime === time
                    ? 'bg-yellow-600 text-white border-2 border-yellow-600'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-yellow-400'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleConfirm}
            disabled={!selectedTime}
            className={`w-full py-3 rounded-xl font-bold transition-colors ${
              selectedTime
                ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Bevestig tijd
          </button>
        </div>
      </div>
    </div>
  );
}