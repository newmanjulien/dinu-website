import { createContext } from 'svelte';

export const [getBookingReveal, setBookingReveal] = createContext<{ complete: () => void }>();
