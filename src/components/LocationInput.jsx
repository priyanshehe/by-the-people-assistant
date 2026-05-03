import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Search, Map } from 'lucide-react';
import locations from '../data/locations.json';

const LocationInput = ({ location, setLocation, t }) => {
  const [inputValue, setInputValue] = useState(location || '');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (value.trim().length > 0) {
      const lowerVal = value.toLowerCase();
      
      const startingMatches = locations.filter(loc => 
        loc.name.toLowerCase().startsWith(lowerVal)
      );
      
      const partialMatches = locations.filter(loc => 
        !loc.name.toLowerCase().startsWith(lowerVal) && 
        loc.name.toLowerCase().includes(lowerVal)
      );
      
      const combined = [...startingMatches, ...partialMatches].slice(0, 8);
      
      setSuggestions(combined);
      setShowDropdown(true);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setLocation(inputValue.trim());
      setShowDropdown(false);
    }
  };

  const handleSuggestionClick = (loc) => {
    setInputValue(loc.name);
    setLocation(loc.name);
    setShowDropdown(false);
  };

  return (
    <div className="location-card card p-6 animate-fade-in text-center" style={{ animationDelay: '0.1s' }}>
      <div className="flex flex-col items-center gap-4 mb-6">
        <div className="bg-primary-light p-4 rounded-full text-primary">
          <MapPin size={32} />
        </div>
        <div>
          <h3 className="font-bold text-xl">{t.setLocationTitle}</h3>
          <p className="text-sm text-light mt-1">{t.setLocationDesc}</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 relative" ref={dropdownRef}>
        <div className="w-full max-w-md mx-auto relative">
          <input
            type="text"
            className="input-field px-4 py-3 w-full text-center border-2 focus:border-primary transition-colors relative z-10"
            placeholder={t.locationPlaceholder}
            value={inputValue}
            onChange={handleInputChange}
            onFocus={() => { if(suggestions.length > 0) setShowDropdown(true); }}
          />
          
          {/* Autocomplete Dropdown */}
          {showDropdown && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-lg shadow-xl z-50 overflow-hidden text-left max-h-60 overflow-y-auto">
              <ul className="py-1">
                {suggestions.map((loc, index) => (
                  <li key={`${loc.name}-${index}`}>
                    <button
                      type="button"
                      onClick={() => handleSuggestionClick(loc)}
                      className="w-full text-left px-4 py-2.5 hover:bg-primary-light hover:text-primary transition-colors flex items-center gap-3 border-b border-gray-50 last:border-0"
                    >
                      <Map size={16} className="text-gray-400 flex-shrink-0" />
                      <div>
                        <span className="font-semibold">{loc.name}</span>
                        <span className="text-xs text-gray-500 ml-1">
                          ({loc.type}, {loc.state})
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <button 
          type="submit" 
          className="btn btn-primary w-full"
          style={{ maxWidth: '200px', padding: '0.75rem 1rem' }}
        >
          {t.confirmLocationBtn}
        </button>
      </form>

      {location && (
        <div className="mt-4 p-3 bg-secondary bg-opacity-10 rounded-md border border-secondary border-opacity-20 flex items-center gap-2 justify-center">
          <span className="text-secondary font-medium">{t.locationSetTo}</span>
          <span className="font-bold">{location}</span>
        </div>
      )}
    </div>
  );
};

export default LocationInput;
