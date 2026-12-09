import {useState, useEffect} from 'react'

export default function useApi(url) {
    const [data, setData] = useState();
    const [error, setError] = useState();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError("");

        async function charger(){
            try{
                const response = await fetch(url, {signal: controller.signal});
                if (!response.ok) throw new Error("HTTP " + response.status);
                const json = await response.json();
                if (!controller.signal.aborted) setData(json);
            }catch (e) {
                if(!controller.signal.aborted) setError(e.message);
            } finally {
                if(!controller.signal.aborted) setLoading(false);
            }
        }
        charger();
        return () => controller.abort();
    }, [url]);
    return {data, loading, error};
}