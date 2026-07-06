import { create } from 'zustand'

const useZustand = create((set) => ({
    isActive: false,
    toggleIsActive: () => set((state) => ({ isActive: !state.isActive })),
    // setIsActive: (value) => set({ isActive: value }),
}))

export default useZustand