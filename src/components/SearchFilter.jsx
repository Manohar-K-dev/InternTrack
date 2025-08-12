import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchFilter = ({
  searchTerm,
  setSearchTerm,
  typeFilter,
  setTypeFilter,
  workTypeFilter,
  setWorkTypeFilter,
  departmentFilter,
  setDepartmentFilter,
  salaryRangeFilter,
  setSalaryRangeFilter,
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8 transition-colors duration-200">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Search & Filter</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by role, company, keyword..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors duration-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Type Filter */}
        <select
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors duration-200"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="internship">Internships</option>
          <option value="job">Full-time Jobs</option>
        </select>

        {/* Work Type Filter */}
        <select
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors duration-200"
          value={workTypeFilter}
          onChange={(e) => setWorkTypeFilter(e.target.value)}
        >
          <option value="all">All Locations</option>
          <option value="remote">Remote</option>
          <option value="on-site">On-site</option>
          <option value="hybrid">Hybrid</option>
        </select>

        {/* Department Filter */}
        <select
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors duration-200"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Data Science">Data Science</option>
          <option value="Design">Design</option>
          <option value="Marketing">Marketing</option>
          <option value="Infrastructure">Infrastructure</option>
        </select>

        {/* Salary Range Filter */}
        <select
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors duration-200"
          value={salaryRangeFilter}
          onChange={(e) => setSalaryRangeFilter(e.target.value)}
        >
          <option value="">All Salaries</option>
          <option value="0-2000">$0 - $2,000</option>
          <option value="2000-5000">$2,000 - $5,000</option>
          <option value="50000-80000">$50,000 - $80,000</option>
          <option value="80000-100000">$80,000 - $100,000</option>
          <option value="100000+">$100,000+</option>
        </select>
      </div>
    </div>
  );
};

export default SearchFilter;


