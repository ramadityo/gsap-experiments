import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useZustand from '../store/store'

gsap.registerPlugin(useGSAP)

export default function Navbar() {
    const { isActive, toggleIsActive } = useZustand()
    const btnRef = useRef(null)
    const bar1Ref = useRef(null)
    const bar2Ref = useRef(null)

    const { contextSafe } = useGSAP({ scope: btnRef })

    const handleToggle = contextSafe(() => {
        toggleIsActive()
        // animate to X when opening, back to bars when closing
        const opening = !isActive
        // bar height=3px, gap=6px → center-to-center = 9px → each bar moves 4.5px
        gsap.to(bar1Ref.current, {
            rotation: opening ? 45 : 0,
            y: opening ? 4.5 : 0,
            transformOrigin: '50% 50%',
            duration: 0.4,
            ease: 'power3.inOut',
        })
        gsap.to(bar2Ref.current, {
            rotation: opening ? -45 : 0,
            y: opening ? -4.5 : 0,
            transformOrigin: '50% 50%',
            duration: 0.4,
            ease: 'power3.inOut',
        })
    })

    return (
        <div className='fixed top-0 left-0 z-100 w-full px-8 py-8 flex items-center justify-between'>
            <div className='w-8 h-8 bg-[#E12943]' />

            <div className='flex items-center gap-2'>
                <button
                    ref={btnRef}
                    onClick={handleToggle}
                    aria-label={isActive ? 'Close menu' : 'Open menu'}
                    aria-expanded={isActive}
                    className='cursor-pointer relative w-8 h-8 flex flex-col justify-center gap-[6px]'
                >
                    <span ref={bar1Ref} className='w-full h-[3px] bg-black block' />
                    <span ref={bar2Ref} className='w-full h-[3px] bg-black block' />
                </button>
            </div>
        </div>
    )
}
