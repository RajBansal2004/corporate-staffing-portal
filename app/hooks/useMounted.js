import { useEffect, useState } from "react";

export function useMounted() {
    const [mounted, setMounted] = useState(false);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional client-only mount guard to avoid SSR/hydration mismatches
    useEffect(() => setMounted(true), []);
    return mounted;
}
