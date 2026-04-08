'use client'

import { useState } from 'react'
import { Search, Filter, Heart, MapPin, Clock, DollarSign, Users } from 'lucide-react'
import { Project } from '@/types'

// Mock data
const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Clean Water Initiative',
    description: 'Providing clean water access to rural communities through well construction and water purification systems. This project aims to install 50 water wells across underserved regions.',
    ngoAddress: 'GD5...ABC',
    targetAmount: 50000,
    currentAmount: 32000,
    milestones: [
      {
        id: 1,
        title: 'Site Survey & Planning',
        description: 'Conduct geological surveys and create implementation plan',
        amount: 5000,
        completed: true,
        evidenceUrl: 'https://example.com/evidence1',
        votingDeadline: Date.now() - 86400000,
        votesYes: 25000,
        votesNo: 2000
      },
      {
        id: 2,
        title: 'Well Construction Phase 1',
        description: 'Construct first 5 wells in priority villages',
        amount: 15000,
        completed: false,
        evidenceUrl: '',
        votingDeadline: 0,
        votesYes: 0,
        votesNo: 0
      }
    ],
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
    status: 'active',
    category: 'Water & Sanitation',
    location: 'East Africa'
  },
  {
    id: '2',
    title: 'Education for All',
    description: 'Building schools and providing educational resources to underserved communities. We will construct 10 schools and provide scholarships to 500 students.',
    ngoAddress: 'GD5...XYZ',
    targetAmount: 75000,
    currentAmount: 15000,
    milestones: [
      {
        id: 1,
        title: 'Land Acquisition',
        description: 'Purchase land for school construction',
        amount: 10000,
        completed: false,
        evidenceUrl: '',
        votingDeadline: 0,
        votesYes: 0,
        votesNo: 0
      }
    ],
    createdAt: Date.now() - 15 * 24 * 60 * 60 * 1000,
    status: 'active',
    category: 'Education',
    location: 'Southeast Asia'
  },
  {
    id: '3',
    title: 'Emergency Medical Relief',
    description: 'Providing medical supplies and emergency healthcare to disaster-affected regions. Immediate response to save lives.',
    ngoAddress: 'GD5...MED',
    targetAmount: 30000,
    currentAmount: 28000,
    milestones: [
      {
        id: 1,
        title: 'Medical Supplies Procurement',
        description: 'Purchase essential medical supplies and equipment',
        amount: 15000,
        completed: true,
        evidenceUrl: 'https://example.com/evidence2',
        votingDeadline: Date.now() - 86400000 * 2,
        votesYes: 20000,
        votesNo: 1000
      },
      {
        id: 2,
        title: 'Medical Team Deployment',
        description: 'Deploy medical teams to affected areas',
        amount: 10000,
        completed: true,
        evidenceUrl: 'https://example.com/evidence3',
        votingDeadline: Date.now() - 86400000,
        votesYes: 13000,
        votesNo: 500
      }
    ],
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
    status: 'active',
    category: 'Healthcare',
    location: 'Disaster Zone'
  }
]

const categories = ['All', 'Education', 'Healthcare', 'Water & Sanitation', 'Food Security', 'Shelter', 'Other']

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.createdAt - a.createdAt
      case 'oldest':
        return a.createdAt - b.createdAt
      case 'most_funded':
        return b.currentAmount - a.currentAmount
      case 'least_funded':
        return a.currentAmount - b.currentAmount
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <h1 className="text-2xl font-bold text-gray-900">Discover Projects</h1>
            <p className="text-gray-600">Support transparent NGO campaigns on the blockchain</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="most_funded">Most Funded</option>
                <option value="least_funded">Least Funded</option>
              </select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {project.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    {Math.round((project.currentAmount / project.targetAmount) * 100)}% funded
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{Math.floor((Date.now() - project.createdAt) / (24 * 60 * 60 * 1000))} days ago</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">
                      ${project.currentAmount.toLocaleString()} / ${project.targetAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(project.currentAmount / project.targetAmount) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{Object.keys(project.donors || {}).length} donors</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <span>{project.milestones.length} milestones</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                    Donate Now
                  </button>
                  <button className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
