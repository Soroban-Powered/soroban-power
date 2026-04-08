'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { 
  ArrowLeft, 
  DollarSign, 
  Users, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ExternalLink,
  Heart,
  Share2
} from 'lucide-react'
import { Project, TransparencyEvent, Milestone } from '@/types'

// Mock project data (in a real app, this would be fetched based on the ID)
const mockProject: Project = {
  id: '1',
  title: 'Clean Water Initiative',
  description: 'Providing clean water access to rural communities through well construction and water purification systems. This project aims to install 50 water wells across underserved regions, impacting over 10,000 people with access to clean drinking water.',
  ngoAddress: 'GD5...ABC',
  targetAmount: 50000,
  currentAmount: 32000,
  milestones: [
    {
      id: 1,
      title: 'Site Survey & Planning',
      description: 'Conduct geological surveys and create implementation plan for well locations',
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
      votingDeadline: Date.now() + 7 * 24 * 60 * 60 * 1000,
      votesYes: 8000,
      votesNo: 3000
    }
  ],
  createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
  status: 'active',
  category: 'Water & Sanitation',
  location: 'East Africa'
}

// Mock transparency events
const mockTransparencyEvents: TransparencyEvent[] = [
  {
    id: '1',
    type: 'donation',
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    description: 'Anonymous donation received',
    amount: 500,
    actor: 'GD5...XYZ',
    transactionHash: '0x1234...5678'
  },
  {
    id: '2',
    type: 'milestone_submitted',
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
    description: 'Milestone "Well Construction Phase 1" submitted for review',
    actor: 'GD5...ABC',
    transactionHash: '0x5678...1234'
  },
  {
    id: '3',
    type: 'milestone_approved',
    timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    description: 'Milestone "Site Survey & Planning" approved by donors',
    actor: 'Donors',
    transactionHash: '0x9101...1121'
  },
  {
    id: '4',
    type: 'funds_released',
    timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    description: '$5,000 released for Site Survey & Planning milestone',
    amount: 5000,
    actor: 'Smart Contract',
    transactionHash: '0x3141...5926'
  }
]

export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'transparency'>('overview')
  const [donationAmount, setDonationAmount] = useState('')

  const progressPercentage = (mockProject.currentAmount / mockProject.targetAmount) * 100
  const donorsCount = Object.keys(mockProject.donors || {}).length || 127 // Mock donor count

  const getEventIcon = (type: TransparencyEvent['type']) => {
    switch (type) {
      case 'donation':
        return <DollarSign className="h-5 w-5 text-green-600" />
      case 'milestone_submitted':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case 'milestone_approved':
        return <CheckCircle className="h-5 w-5 text-blue-600" />
      case 'funds_released':
        return <DollarSign className="h-5 w-5 text-purple-600" />
      default:
        return <Clock className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center gap-4 mb-4">
              <Link 
                href="/projects"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <h1 className="text-3xl font-bold text-gray-900">{mockProject.title}</h1>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    {mockProject.status}
                  </span>
                </div>
                <p className="text-gray-600 text-lg mb-4">{mockProject.description}</p>
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{mockProject.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{donorsCount} donors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Started {Math.floor((Date.now() - mockProject.createdAt) / (24 * 60 * 60 * 1000))} days ago</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4 lg:mt-0">
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100">
                  <Heart className="h-4 w-4" />
                  Save
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Funding Progress */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Funding Progress</h2>
            <span className="text-2xl font-bold text-primary-600">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-lg">
              <span className="text-gray-600">Raised</span>
              <span className="font-bold text-gray-900">
                ${mockProject.currentAmount.toLocaleString()} / ${mockProject.targetAmount.toLocaleString()}
              </span>
            </div>
            <div className="bg-gray-200 rounded-full h-4">
              <div
                className="bg-primary-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>${mockProject.targetAmount - mockProject.currentAmount.toLocaleString()} remaining</span>
              <span>{donorsCount} donors</span>
            </div>
          </div>
        </div>

        {/* Donation Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Make a Donation</h3>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Enter amount (USD)"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
              Donate USDC
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Donations are processed through the Stellar network and held in smart contract escrow
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('milestones')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'milestones'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Milestones ({mockProject.milestones.length})
              </button>
              <button
                onClick={() => setActiveTab('transparency')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'transparency'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Transparency Timeline
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">About This Campaign</h3>
                  <p className="text-gray-600">{mockProject.description}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Campaign Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">NGO Address</div>
                      <div className="font-mono text-sm">{mockProject.ngoAddress}</div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Category</div>
                      <div className="font-medium">{mockProject.category}</div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Total Milestones</div>
                      <div className="font-medium">{mockProject.milestones.length}</div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Completed Milestones</div>
                      <div className="font-medium">{mockProject.milestones.filter(m => m.completed).length}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'milestones' && (
              <div className="space-y-4">
                {mockProject.milestones.map((milestone) => (
                  <div key={milestone.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{milestone.title}</h4>
                          {milestone.completed ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              In Progress
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mb-3">{milestone.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-500">Amount: ${milestone.amount.toLocaleString()}</span>
                          {milestone.votingDeadline > 0 && (
                            <span className="text-gray-500">
                              Voting deadline: {new Date(milestone.votingDeadline).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="ml-4">
                        {milestone.completed ? (
                          <button className="text-gray-400 px-3 py-1 rounded border border-gray-300 text-sm">
                            View Evidence
                          </button>
                        ) : (
                          <button className="bg-primary-600 text-white px-3 py-1 rounded text-sm hover:bg-primary-700">
                            Vote Now
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'transparency' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Blockchain Transparency Timeline</h3>
                {mockTransparencyEvents.map((event, index) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        {getEventIcon(event.type)}
                      </div>
                      {index < mockTransparencyEvents.length - 1 && (
                        <div className="w-0.5 h-16 bg-gray-300 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{event.description}</h4>
                          <span className="text-sm text-gray-500">
                            {new Date(event.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>By: {event.actor}</span>
                          {event.amount && <span>Amount: ${event.amount.toLocaleString()}</span>}
                          {event.transactionHash && (
                            <a
                              href={`https://stellar.expert/explorer/testnet/tx/${event.transactionHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-primary-600 hover:text-primary-800"
                            >
                              <ExternalLink className="h-3 w-3" />
                              View on Explorer
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
