import React, { useEffect, useState } from 'react';
import Country from '../country/Country';
import './countries.css'

const Countries = () => {
    const [countries, setCountrires] = useState([]);
    const [visitedCountries, setVisitedCountries] = useState([]);


    useEffect(() => {
        fetch('https://restcountries.com/v3.1/independent?status=true')
            .then(res => res.json())
            .then(data => setCountrires(data))
    }, []);
    
    const handleVisitedCountry = (country) =>{
        console.log('Country added');
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
    }

    return (
        <div>
            <h3>Number of Countries: {countries.length}</h3>
            <div>
                <h5>Visited Countries: {visitedCountries.length}</h5>
                {visitedCountries.map(country => <img className='country-img' key={country.cca2} src={country.flags.png} alt={country.flags.alt} width="50px" />)}
                
            </div>
            <div className='countries-container'>
                {
                    countries.map(country => <Country handleVisitedCountry = {handleVisitedCountry} country={country} key={country.cca2}></Country>)
                }
            </div>

           
        </div>
    );
};

export default Countries;