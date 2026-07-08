export interface KarachiTimeStatus {
  isOpen: boolean;
  dayName: string;
  hoursToday: string;
  nextStatusMessage: string;
  currentTimeStr: string;
}

export function getKarachiTimeStatus(): KarachiTimeStatus {
  // Get current UTC time and adjust to Karachi time (UTC+5)
  const now = new Date();
  const utcOffset = now.getTimezoneOffset() * 60 * 1000;
  const utcTime = now.getTime() + utcOffset;
  const karachiTime = new Date(utcTime + (5 * 60 * 60 * 1000));

  const day = karachiTime.getDay(); // 0 is Sunday, 1 is Monday, etc.
  const hours = karachiTime.getHours();
  const minutes = karachiTime.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  const daysOfWeek = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const dayName = daysOfWeek[day];

  // Map timings: [openHour, openMin, closeHour, closeMin]
  let openMinutes = 8 * 60 + 30; // 8:30 AM default
  let closeMinutes = 21 * 60;    // 9:00 PM default
  let hoursToday = '8:30 AM – 9:00 PM';

  if (dayName === 'Sunday') {
    openMinutes = 15 * 60 + 30; // 3:30 PM
    closeMinutes = 17 * 60;     // 5:00 PM
    hoursToday = '3:30 PM – 5:00 PM';
  } else if (dayName === 'Tuesday') {
    closeMinutes = 21 * 60 + 30; // 9:30 PM
    hoursToday = '8:30 AM – 9:30 PM';
  } else {
    hoursToday = '8:30 AM – 9:00 PM';
  }

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  // Format Karachi current time
  let ampm = hours >= 12 ? 'PM' : 'AM';
  let formattedHours = hours % 12;
  formattedHours = formattedHours ? formattedHours : 12; // 0 should be 12
  const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
  const currentTimeStr = `${formattedHours}:${formattedMinutes} ${ampm}`;

  let nextStatusMessage = '';
  if (isOpen) {
    const remainingMinutes = closeMinutes - currentMinutes;
    const remainingHours = Math.floor(remainingMinutes / 60);
    const remMin = remainingMinutes % 60;
    if (remainingHours > 0) {
      nextStatusMessage = `We are open! Closes in ${remainingHours}h ${remMin}m`;
    } else {
      nextStatusMessage = `We are open! Closes in ${remMin}m`;
    }
  } else {
    if (currentMinutes < openMinutes) {
      nextStatusMessage = `Opening today at ${dayName === 'Sunday' ? '3:30 PM' : '8:30 AM'}`;
    } else {
      const nextDayName = daysOfWeek[(day + 1) % 7];
      const nextOpenTime = nextDayName === 'Sunday' ? '3:30 PM' : '8:30 AM';
      nextStatusMessage = `Closed now • Opens tomorrow (${nextDayName}) at ${nextOpenTime}`;
    }
  }

  return {
    isOpen,
    dayName,
    hoursToday,
    nextStatusMessage,
    currentTimeStr,
  };
}
