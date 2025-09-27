import React, { useState } from "react";

const SearchBar =({onSearch})=>{

    const [city,setCity]=useState("");
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        onSearch(city);
        setCity("")
    };
    return (
     <form onSubmit={handleSubmit}>
        <input type="text" placeholder="enter city name" value={city} onChange={(e)=>setCity(e.target.value)}/>
        <button type="submit">Search</button>
     </form>
    );
}

export default SearchBar;