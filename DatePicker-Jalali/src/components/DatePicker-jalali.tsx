
import React, { useState, useRef } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";

// Define a custom interface for the DatePicker ref
interface DatePickerRef {
  openCalendar: () => void;
  closeCalendar: () => void;
}

const DatePickerJalali: React.FC = () => {
  const [dateRange, setDateRange] = useState<DateObject[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const datePickerRef = useRef<DatePickerRef>(null);

  const formatDateRange = (dates: DateObject[]) => {
    if (dates.length === 0) return "";
    if (dates.length === 1) return dates[0].format("YYYY/MM/DD");
    return `${dates[0].format("YYYY/MM/DD")} - ${dates[1].format("YYYY/MM/DD")}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (!value) {
      setDateRange([]);
      return;
    }

    const dates = value.split(" - ").map((dateStr) => {
      try {
        return new DateObject({ date: dateStr, calendar: persian, locale: persian_fa });
      } catch {
        return null;
      }
    }).filter((date): date is DateObject => date !== null);

    if (dates.length > 0) {
      setDateRange(dates);
    }
  };

  const handleDateChange = (dates: DateObject[]) => {
    setDateRange(dates);
    setInputValue(formatDateRange(dates));
  };

  const openCalendar = () => {
    if (datePickerRef.current) {
      datePickerRef.current.openCalendar();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <Popover>
        <PopoverTrigger asChild>
          <div className="relative">
            <Input
              value={inputValue}
              onChange={handleInputChange}
              placeholder="تاریخ را وارد کنید (مثال: 1403/07/09 - 1403/07/10)"
              className="w-full pr-10"
              onClick={openCalendar}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full"
              onClick={openCalendar}
            >
              <CalendarIcon className="h-4 w-4" />
            </Button>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <DatePicker
            ref={datePickerRef}
            range
            calendar={persian}
            locale={persian_fa}
            value={dateRange}
            onChange={handleDateChange}
            format="YYYY/MM/DD"
            calendarPosition="bottom-right"
            className="font-sans"
            style={{
              padding: "16px",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          />
        </PopoverContent>
      </Popover>
      <div className="mt-4">
        <p className="text-sm text-gray-600">
          تاریخ انتخاب‌شده: {formatDateRange(dateRange)}
        </p>
      </div>
    </div>
  );
};

export default DatePickerJalali;