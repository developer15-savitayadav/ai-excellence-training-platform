import { useEffect, useMemo, useRef } from 'react';

export default function useDebouncedCallback(callback, delay = 350) {
    const callbackRef = useRef(callback);
    const timerRef = useRef(null);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    return useMemo(() => {
        const fn = (...args) => {
            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => callbackRef.current(...args), delay);
        };
        fn.cancel = () => clearTimeout(timerRef.current);
        return fn;
    }, [delay]);
}
