import { useEffect, useState } from 'react';

const format = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Edmonton', hour: 'numeric', minute: '2-digit' }).format(new Date());

export const useCalgaryTime = () => {
  const [time, setTime] = useState(format);
  useEffect(() => {
    const timer = setInterval(() => setTime(format()), 10000);
    return () => clearInterval(timer);
  }, []);
  return time;
};
