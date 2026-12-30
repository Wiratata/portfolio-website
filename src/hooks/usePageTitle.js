import { useEffect } from 'react';

export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Wiranata` : 'Wiranata | Motion Designer & Frontend Developer';
  }, [title]);
};
