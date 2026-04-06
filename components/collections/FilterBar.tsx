'use client';
import React from 'react';

interface FilterBarProps {
  filters: {
    gender: string;
    fabric: string;
    season: string;
    sort: string;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setFilters: React.Dispatch<React.SetStateAction<any>>;
}

export function FilterBar({ filters, setFilters }: FilterBarProps) {
  const handleFilterChange = (key: string, value: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setFilters((prev: any) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-brand-green/10 mb-8 flex flex-wrap gap-4 items-center">
      <div className="flex flex-col gap-1 w-full sm:w-auto flex-1 min-w-[120px]">
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Gender</label>
        <select 
          value={filters.gender}
          onChange={(e) => handleFilterChange('gender', e.target.value)}
          className="border border-brand-green/20 rounded-md p-2 text-sm focus:ring-brand-gold focus:border-brand-gold outline-none"
        >
          <option value="All">All Genders</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
        </select>
      </div>

      <div className="flex flex-col gap-1 w-full sm:w-auto flex-1 min-w-[120px]">
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Fabric</label>
        <select 
          value={filters.fabric}
          onChange={(e) => handleFilterChange('fabric', e.target.value)}
          className="border border-brand-green/20 rounded-md p-2 text-sm focus:ring-brand-gold focus:border-brand-gold outline-none"
        >
          <option value="All">All Fabrics</option>
          <option value="Lawn">Lawn</option>
          <option value="Khaddar">Khaddar</option>
          <option value="Cotton">Cotton</option>
          <option value="Linen">Linen</option>
          <option value="Velvet">Velvet</option>
          <option value="Chiffon">Chiffon</option>
        </select>
      </div>

      <div className="flex flex-col gap-1 w-full sm:w-auto flex-1 min-w-[120px]">
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Season</label>
        <select 
          value={filters.season}
          onChange={(e) => handleFilterChange('season', e.target.value)}
          className="border border-brand-green/20 rounded-md p-2 text-sm focus:ring-brand-gold focus:border-brand-gold outline-none"
        >
          <option value="All">All Seasons</option>
          <option value="Summer">Summer</option>
          <option value="Winter">Winter</option>
          <option value="All Season">All Season</option>
        </select>
      </div>

      <div className="flex flex-col gap-1 w-full sm:w-auto flex-1 min-w-[140px]">
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Sort By</label>
        <select 
          value={filters.sort}
          onChange={(e) => handleFilterChange('sort', e.target.value)}
          className="border border-brand-green/20 rounded-md p-2 text-sm focus:ring-brand-gold focus:border-brand-gold outline-none"
        >
          <option value="Newest">Newest First</option>
          <option value="Price: Low to High">Price: Low to High</option>
          <option value="Price: High to Low">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
