'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, DollarSign, Users, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { Project, Milestone } from '@/types'

// Mock data
const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Clean Water Initiative',
    description: 'Providing clean water access to rural communities through well construction and water purification systems.',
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
    description: 'Building schools and providing educational resources to underserved communities.',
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
  }
]

export default function Dashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const totalRaised = mockProjects.reduce((sum, project) => sum + project.currentAmount, 0)
  const totalTarget = mockProjects.reduce((sum, project) => sum + project.targetAmount, 0)
  const activeProjects = mockProjects.filter(p => p.status === 'active').length
  const completedMilestones = mockProjects.reduce((sum, project) => 
    sum + project.milestones.filter(m => m.completed).length, 0
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">NGO Dashboard</h1>
              <p className="text-gray-600">Manage your fundraising campaigns</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              New Campaign
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Raised</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${totalRaised.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-lg p-3">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-gray-900">{activeProjects}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-lg p-3">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed Milestones</p>
                <p className="text-2xl font-bold text-gray-900">{completedMilestones}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-orange-100 rounded-lg p-3">
                <AlertCircle className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Funding Progress</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round((totalRaised / totalTarget) * 100)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Your Campaigns</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {mockProjects.map((project) => (
              <div key={project.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-medium text-gray-900">{project.title}</h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{project.description}</p>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">
                          ${project.currentAmount.toLocaleString()} / ${project.targetAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-2 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${(project.currentAmount / project.targetAmount) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                      <span>{project.milestones.length} milestones</span>
                      <span>{project.milestones.filter(m => m.completed).length} completed</span>
                      <span>{project.location}</span>
                    </div>
                  </div>
                  <div className="ml-4 flex flex-col gap-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                    >
                      Manage Milestones
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Campaign</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Campaign Title
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter campaign title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows={4}
                    placeholder="Describe your campaign"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Target Amount (USD)
                  </label>
                  <input
                    type="number"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="50000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500">
                    <option>Education</option>
                    <option>Healthcare</option>
                    <option>Water & Sanitation</option>
                    <option>Food Security</option>
                    <option>Shelter</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Create Campaign
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
