


import axios from "axios";
import { useEffect, useState } from "react";

const useFetch=(url)=>{
    const [data,setData]=useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState(null);

    useEffect(()=>{
        if(!url) return;

        const fetchData=async()=>{
            setLoading(true);
            setError(null);
            try {
                const res=await axios.get(url);
                setData(res.data);
            } catch (err) {
                setError(err.res?.data?.message||"Somting went wrong");
            }finally{
                setLoading(false);
            }
        }
        fetchData();
    },[url]);
    return {data,loading,error};
}

export default useFetch;