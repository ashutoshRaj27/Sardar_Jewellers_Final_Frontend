import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  // यह React Router Hook हमें वर्तमान URL (path) देता है
  const { pathname } = useLocation();

  // useEffect हर बार 'pathname' (यानी रूट चेंज) होने पर फायर होगा
  useEffect(() => {
    // विंडो को (0, 0) पर स्क्रॉल करें (शीर्ष पर)
    window.scrollTo(0, 0);
  }, [pathname]); // 'pathname' बदलने पर यह प्रभाव चलेगा

  // यह कंपोनेंट कुछ भी रेंडर नहीं करता है, यह सिर्फ साइड इफेक्ट (scrolling) के लिए है
  return null;
};