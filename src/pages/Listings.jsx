import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Building, Calendar, ExternalLink } from 'lucide-react';
import { jobsData } from '../data/jobsData';
import SearchFilter from '../components/SearchFilter';

const Listings = ({ type = 'all' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState(type);
  const [workTypeFilter, setWorkTypeFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [salaryRangeFilter, setSalaryRangeFilter] = useState('');

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.department.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = typeFilter === 'all' || job.type === typeFilter;
      const matchesWorkType = workTypeFilter === 'all' || job.workType === workTypeFilter;
      const matchesDepartment = !departmentFilter || job.department === departmentFilter;
      const matchesSalary = !salaryRangeFilter || true;

      return matchesSearch && matchesType && matchesWorkType && matchesDepartment && matchesSalary;
    });
  }, [searchTerm, typeFilter, workTypeFilter, departmentFilter, salaryRangeFilter]);

  const getTypeColor = (jobType) => {
    return jobType === 'internship'
      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
  };

  const getWorkTypeIcon = (workType) => {
    switch (workType) {
      case 'remote':
        return '🏠';
      case 'hybrid':
        return '🔄';
      default:
        return '🏢';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {type === 'internship' ? 'Internships' : type === 'job' ? 'Jobs' : 'All Opportunities'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Discover amazing opportunities at top companies</p>
        </div>

        <SearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          workTypeFilter={workTypeFilter}
          setWorkTypeFilter={setWorkTypeFilter}
          departmentFilter={departmentFilter}
          setDepartmentFilter={setDepartmentFilter}
          salaryRangeFilter={salaryRangeFilter}
          setSalaryRangeFilter={setSalaryRangeFilter}
        />

        <div className="mb-4">
          <p className="text-gray-600 dark:text-gray-400">Showing {filteredJobs.length} opportunities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(job.type)}`}>
                        {job.type === 'internship' ? 'Internship' : 'Full-time'}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {getWorkTypeIcon(job.workType)} {job.workType}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                      {job.title}
                    </h3>
                    <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                      <Building className="w-4 h-4 mr-1" />
                      <span className="font-medium">{job.company}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{job.salary}</span>
                  </div>
                  {job.duration && (
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{job.duration}</span>
                    </div>
                  )}
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>Apply by {new Date(job.deadline).toLocaleDateString()}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{job.description}</p>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full">
                    {job.department}
                  </span>
                  <div className="flex space-x-2">
                    <Link
                      to={`/job/${job.id}`}
                      className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
                    >
                      View Details
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </Link>
                    <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors duration-200">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No opportunities found</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search criteria or check back later for new listings.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;


