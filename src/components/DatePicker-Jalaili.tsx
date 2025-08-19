import React from "react";
import DatePicker, {
  DateObject,
  type MapDaysProps,
  type Value,
} from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import "react-multi-date-picker/styles/colors/yellow.css";
import "react-multi-date-picker/styles/colors/green.css";
import "react-multi-date-picker/styles/colors/teal.css";
import "react-multi-date-picker/styles/backgrounds/bg-dark.css";
import "react-multi-date-picker/styles/backgrounds/bg-gray.css";
import "react-multi-date-picker/styles/backgrounds/bg-brown.css";
import "react-multi-date-picker/styles/colors/red.css";
import "react-multi-date-picker/styles/colors/purple.css";
import "react-multi-date-picker/styles/layouts/mobile.css";
import InputIcon from "react-multi-date-picker/components/input_icon";

interface JalaliRangeDatePickerProps {
  value?: Value;
  onChange?: (
    date: DateObject | DateObject[] | DateObject[][] | null,
    options?: {
      validatedValue: string | string[];
      input: HTMLElement;
      isTyping: boolean;
    }
  ) => void;
  ref?: React.RefObject<HTMLInputElement>;
  datetheme?: string;
  mapdays?: (props: MapDaysProps) => void;
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
  numberOfMonths?: number;
  calendarPosition?:
    | "top"
    | "bottom"
    | "top-center"
    | "bottom-center"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";

  format?: string;
  id?: string;
  name?: string;
  onOpen?: () => void;
  onClose?: () => void;
  editable?: boolean;
  dateSeparator?: string;
  range?: boolean;
  multiple?: boolean;
  onlyMonthPicker?: boolean;
  onlyYearPicker?: boolean;
  minDate?: Date | string;
  maxDate?: Date | string;
  disabled?: boolean;
  highlightToday?: boolean;
  hideOnScroll?: boolean;
  portal?: boolean;
  [key: string]: unknown;
}

const JalaliRangeDatePicker: React.FC<JalaliRangeDatePickerProps> = ({
  value,
  onChange,
  datetheme,
  className,
  disabled,
  hideOnScroll,
  highlightToday,
  maxDate,
  minDate,
  portal,
  mapdays,
  ref,
  numberOfMonths,
  placeholder,
  format,
  onlyYearPicker,
  dateSeparator,
  onlyMonthPicker,
  range,
  multiple,
  calendarPosition = "bottom-center",
  editable = true,
  style,
  onOpen,
  onClose,
  id,
  name,
  ...rest
}) => {
  return (
    <div dir="rtl">
      <DatePicker
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        calendar={persian}
        onlyYearPicker={onlyYearPicker}
        onlyMonthPicker={onlyMonthPicker}
        range={range}
        dateSeparator={dateSeparator}
        multiple={multiple}
        locale={persian_fa}
        maxDate={maxDate}
        minDate={minDate}
        disabled={disabled}
        hideOnScroll={hideOnScroll}
        highlightToday={highlightToday}
        portal={portal}
        className={datetheme}
        numberOfMonths={numberOfMonths}
        calendarPosition={calendarPosition}
        placeholder={placeholder}
        editable={editable}
        format={format}
        style={style}
        onOpen={onOpen}
        onClose={onClose}
        render={<InputIcon className={className} />}
        ref={ref}
        mapDays={mapdays}
        {...rest}
      />
    </div>
  );
};

export default JalaliRangeDatePicker;
                                                //  ****        Read Me!           ****
// To use this component run in tne bash this command :
// *npm/pnpm install react-multi-date-picker
// *npm/pnpm install react-date-object
// This Component Made according to https://shahabyazdi.github.io/react-multi-date-picker/fa/
// And You Can See the Properties in This Document.
// To Give a Type to Your Variable in this Component in TypeScript First import type{Value}
// then use it in generic type  in ur code! Example :
// {
// const [Value,setValue] = useState<Value>(null)
// }
// For More Information read the document of this Component => https://shahabyazdi.github.io/react-multi-date-picker/fa/ 
