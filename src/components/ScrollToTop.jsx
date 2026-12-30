import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    // Back, forward and reload keep the place the visitor was at.
    if (navigation !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigation]);

  return null;
};

export default ScrollToTop;
