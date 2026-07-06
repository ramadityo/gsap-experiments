"use client"

import LocomotiveScroll from 'locomotive-scroll';
import React, { useEffect } from 'react'

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll({
      lenisOptions: {
        wrapper: document.querySelector('.scroll-container'),
        content: document.querySelector('.scroll-content'),
        autoStart: false,
        infinite: true
      },
    });

    locomotiveScroll.start()

    return () => {
      locomotiveScroll.destroy()
    }
  }, [])
  return (
    <div className='w-full'>{children}</div>
  )
}
