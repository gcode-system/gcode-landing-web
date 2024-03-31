import { useState, useEffect } from 'react';

export function useDeviceSize(): {
  deviceWidth: number;
  deviceHeight: number;
} {
  const [deviceWidth, setDeviceWidth] = useState<number>(0);
  const [deviceHeight, setDeviceHeight] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => {
      setDeviceWidth(window.innerWidth);
      setDeviceHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return { deviceWidth, deviceHeight };
}
