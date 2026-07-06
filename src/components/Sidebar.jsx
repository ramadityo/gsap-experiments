import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useZustand from '../store/store'

gsap.registerPlugin(useGSAP)

const NAV_LINKS = ['Home', 'Projects', 'About', 'Services', 'News', 'Contact']

export default function Sidebar() {
    const { isActive, toggleIsActive } = useZustand()
    const containerRef = useRef(null)
    const tlRef = useRef(null)

    useGSAP(() => {
        // Set initial state — links hidden below, footer hidden
        gsap.set('.sidebar-link', { y: 60, autoAlpha: 0 })
        gsap.set('.sidebar-footer', { y: 20, autoAlpha: 0 })

        tlRef.current = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
            .to('.sidebar-link', {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
                stagger: { each: 0.07, from: 'start' },
            })
            .to('.sidebar-footer', {
                y: 0,
                autoAlpha: 1,
                duration: 0.4,
            }, '<0.3')
    }, { scope: containerRef })

    // Drive timeline off isActive
    useGSAP(() => {
        if (!tlRef.current) return
        if (isActive) {
            tlRef.current.restart()
        } else {
            tlRef.current.pause()
        }
    }, { dependencies: [!isActive] })

    return (
        <div
            ref={containerRef}
            aria-hidden={!isActive}
            className='fixed right-0 top-0 z-30 w-[600px] h-full flex flex-col justify-between px-12 py-10 pt-40'
            style={{
                pointerEvents: isActive ? 'auto' : 'none',
            }}
        >
            {/* Nav links */}
            <nav aria-label='Main navigation'>
                <ul className='flex flex-col gap-1'>
                    {NAV_LINKS.map((link) => (
                        <li key={link}>
                            <a
                                href='#'
                                className='sidebar-link block text-[3.25rem] font-bold leading-tight tracking-tight text-black'
                                style={link === 'Home' ? { color: '#E12943' } : {}}
                            >
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer links */}
            <footer className='sidebar-footer flex gap-12'>
                <div>
                    <p className='text-[10px] uppercase tracking-widest text-gray-400 mb-2'>Socials</p>
                    <ul className='flex flex-col gap-1'>
                        {['Instagram', 'LinkedIn', 'X/Twitter'].map((s) => (
                            <li key={s}>
                                <a href='#' className='text-xs text-black hover:underline'>{s}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <p className='text-[10px] uppercase tracking-widest text-gray-400 mb-2'>Quick Links</p>
                    <ul className='flex flex-col gap-1'>
                        {['Privacy Policy ↗', 'Terms & Conditions ↗'].map((q) => (
                            <li key={q}>
                                <a href='#' className='text-xs text-black hover:underline'>{q}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </footer>
        </div>
    )
}
