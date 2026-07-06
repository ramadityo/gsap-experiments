import React from 'react'
import Navbar from '../components/Navbar'
import useZustand from '../store/store'
import DummyContent from '../components/DummyContent'
import SmoothScroll from '../components/SmoothScroll'
import Sidebar from '../components/Sidebar'

export default function FixedUndNav() {
    const { isActive } = useZustand()
    return (
        // This will be parent container
        <div className='relative w-full h-dvh overflow-hidden flex'>
            <Navbar />
            {/* Left Side */}
            <div className='w-full h-dvh flex items-center'>
                <SmoothScroll>
                    <div className='scroll-container overflow-hidden bg-[#040404] relative z-50' style={{ height: isActive ? 'calc(100vh - 32px)' : '100vh', transform: `translateX(${!isActive ? '0' : '-600px'})`, borderRadius: !isActive ? '0' : '32px', transition: 'all .8s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                        <div className='scroll-content'>

                            <DummyContent />
                        </div>
                    </div>
                </SmoothScroll>
            </div>
            {/* Right side — Sidebar */}
            <Sidebar />
        </div>
    )
}
