import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home, DollarSign, ArrowRight } from 'lucide-react';

export const SearchBar: React.FC = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (propertyType) params.set('property_type', propertyType);
    if (budget) params.set('max_price', budget);
    if (search) params.set('search', search);

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="bg-card/95 backdrop-blur-xl p-3 md:p-4 rounded-3xl shadow-hover border border-border max-w-4xl mx-auto space-y-3 text-text-primary"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* City Input */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-surface border border-border rounded-2xl">
          <MapPin className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1 text-left">
            <span className="block text-[10px] font-semibold text-text-secondary uppercase">City</span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-surface text-xs font-medium text-text-primary focus:outline-none cursor-pointer"
            >
              <option value="" className="bg-card text-text-primary">All Cities</option>
              <option value="Mumbai" className="bg-card text-text-primary">Mumbai</option>
              <option value="Pune" className="bg-card text-text-primary">Pune</option>
              <option value="Bangalore" className="bg-card text-text-primary">Bangalore</option>
              <option value="Hyderabad" className="bg-card text-text-primary">Hyderabad</option>
              <option value="Delhi NCR" className="bg-card text-text-primary">Delhi NCR</option>
            </select>
          </div>
        </div>

        {/* Property Type */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-surface border border-border rounded-2xl">
          <Home className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1 text-left">
            <span className="block text-[10px] font-semibold text-text-secondary uppercase">Type</span>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full bg-surface text-xs font-medium text-text-primary focus:outline-none cursor-pointer capitalize"
            >
              <option value="" className="bg-card text-text-primary">All Types</option>
              <option value="apartment" className="bg-card text-text-primary">Apartment</option>
              <option value="villa" className="bg-card text-text-primary">Villa</option>
              <option value="penthouse" className="bg-card text-text-primary">Penthouse</option>
              <option value="plot" className="bg-card text-text-primary">Plot</option>
              <option value="studio" className="bg-card text-text-primary">Studio</option>
            </select>
          </div>
        </div>

        {/* Max Budget */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-surface border border-border rounded-2xl">
          <DollarSign className="w-5 h-5 text-champagne shrink-0" />
          <div className="flex-1 text-left">
            <span className="block text-[10px] font-semibold text-text-secondary uppercase">Max Budget</span>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-surface text-xs font-medium text-text-primary focus:outline-none cursor-pointer"
            >
              <option value="" className="bg-card text-text-primary">Any Budget</option>
              <option value="10000000" className="bg-card text-text-primary">₹1 Crore</option>
              <option value="20000000" className="bg-card text-text-primary">₹2 Crore</option>
              <option value="30000000" className="bg-card text-text-primary">₹3 Crore</option>
              <option value="50000000" className="bg-card text-text-primary">₹5 Crore+</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary h-full rounded-2xl justify-center text-sm font-semibold gap-2 shadow-soft hover:shadow-hover"
        >
          <Search className="w-4 h-4" />
          Search Properties
        </button>
      </div>
    </form>
  );
};
