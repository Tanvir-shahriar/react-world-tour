import React, { useState } from 'react';
import './ country.css'
import CountryData from '../countryData/CountryData';

const Country = ({country, handleVisitedCountry}) => {
    const {name,flags, population, area, cca2} = country;
    const [visited, setVisited]= useState(false);
    
    const handleVisited = () =>{
        setVisited(!visited);
    }
    
    return (
        <div className={`country ${visited ? 'visited' : ''}`}>
            <h3 >Name: {name.common}</h3>
            <img src={flags.png} alt={flags.alt} />
            <p>Population: {population}</p>
            <p>Area: {area}</p>
            <small>Country Code: {cca2} </small>
            <button className='btn' onClick={() =>  handleVisitedCountry(country)}>Mark as Visited</button>
            <button className='btn' onClick={handleVisited}>{visited? 'Going' : 'Not Visted'}</button>
            {visited ? "Yaay" : "Naayt"}
             <hr />
            <CountryData country={country}></CountryData>
        </div>
    );
};

export default Country;