'use client'

import { useState } from 'react'
import { ThumbsUp, ThumbsDown, Clock, Users, FileText, ExternalLink, AlertCircle } from 'lucide-react'
import { Milestone, Vote } from '@/types'

interface MilestoneVotingProps {
  milestone: Milestone
  userDonationAmount: number
  onVote: (milestoneId: number, vote: boolean) => void
  hasVoted?: boolean
  userVote?: boolean
}

export default function MilestoneVoting({
  milestone,
  userDonationAmount,
  onVote,
  hasVoted = false,
  userVote
}: MilestoneVotingProps) {
  const [isVoting, setIsVoting] = useState(false)
  const [showEvidence, setShowEvidence] = useState(false)

  const totalVotes = milestone.votesYes + milestone.votesNo
  const yesPercentage = totalVotes > 0 ? (milestone.votesYes / totalVotes) * 100 : 0
  const noPercentage = totalVotes > 0 ? (milestone.votesNo / totalVotes) * 100 : 0
  const votingWeight = userDonationAmount

  const handleVote = async (vote: boolean) => {
    if (hasVoted) return
    
    setIsVoting(true)
    try {
      await onVote(milestone.id, vote)
    } finally {
      setIsVoting(false)
    }
  }

  const isVotingOpen = milestone.votingDeadline > Date.now()
  const timeRemaining = milestone.votingDeadline - Date.now()
  const daysRemaining = Math.ceil(timeRemaining / (24 * 60 * 60 * 1000))

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{milestone.title}</h3>
            <p className="text-gray-600 text-sm">{milestone.description}</p>
          </div>
          <div className="ml-4 text-right">
            <div className="text-2xl font-bold text-gray-900">${milestone.amount.toLocaleString()}</div>
            <div className="text-sm text-gray-500">Milestone Amount</div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {milestone.completed ? (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-700">Completed</span>
              </div>
            ) : isVotingOpen ? (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-700">
                  Voting Open - {daysRemaining} days remaining
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Voting Closed</span>
              </div>
            )}
          </div>
          {milestone.evidenceUrl && (
            <button
              onClick={() => setShowEvidence(!showEvidence)}
              className="flex items-center gap-2 text-primary-600 hover:text-primary-800 text-sm font-medium"
            >
              <FileText className="h-4 w-4" />
              {showEvidence ? 'Hide' : 'View'} Evidence
            </button>
          )}
        </div>
      </div>

      {/* Evidence Section */}
      {showEvidence && milestone.evidenceUrl && (
        <div className="px-6 py-4 bg-gray-50 border-b">
          <h4 className="font-medium text-gray-900 mb-3">Submitted Evidence</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white rounded-lg p-3 border">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">Progress Report</div>
                  <div className="text-sm text-gray-500">PDF document with detailed progress</div>
                </div>
              </div>
              <a
                href={milestone.evidenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-primary-600 hover:text-primary-800"
              >
                <ExternalLink className="h-4 w-4" />
                View
              </a>
            </div>
            {/* In a real app, you'd have multiple evidence items */}
          </div>
        </div>
      )}

      {/* Voting Results */}
      <div className="px-6 py-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-gray-900">Current Voting Results</h4>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>{totalVotes.toLocaleString()} total votes</span>
          </div>
        </div>
        
        <div className="space-y-3">
          {/* Yes Votes */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <ThumbsUp className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">Yes</span>
              </div>
              <div className="text-sm text-gray-600">
                {milestone.votesYes.toLocaleString()} votes ({yesPercentage.toFixed(1)}%)
              </div>
            </div>
            <div className="bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${yesPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* No Votes */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <ThumbsDown className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium text-red-700">No</span>
              </div>
              <div className="text-sm text-gray-600">
                {milestone.votesNo.toLocaleString()} votes ({noPercentage.toFixed(1)}%)
              </div>
            </div>
            <div className="bg-gray-200 rounded-full h-3">
              <div
                className="bg-red-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${noPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Approval Status */}
        <div className="mt-4 p-3 rounded-lg bg-gray-50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Approval Status</span>
            <span className={`text-sm font-medium ${
              yesPercentage > 50 ? 'text-green-700' : 'text-red-700'
            }`}>
              {yesPercentage > 50 ? 'Approved' : 'Not Approved'}
            </span>
          </div>
        </div>
      </div>

      {/* User Voting Section */}
      {userDonationAmount > 0 && !milestone.completed && isVotingOpen && (
        <div className="px-6 py-4 bg-gray-50">
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2">Cast Your Vote</h4>
            <div className="text-sm text-gray-600">
              Your voting weight: ${votingWeight.toLocaleString()} (based on your donation amount)
            </div>
          </div>

          {hasVoted ? (
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                userVote ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {userVote ? (
                  <ThumbsUp className="h-4 w-4 text-green-600" />
                ) : (
                  <ThumbsDown className="h-4 w-4 text-red-600" />
                )}
              </div>
              <div>
                <div className="font-medium text-gray-900">
                  You voted {userVote ? 'Yes' : 'No'}
                </div>
                <div className="text-sm text-gray-600">
                  Your vote of ${votingWeight.toLocaleString()} has been recorded
                </div>
              </div>
            </div>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => handleVote(true)}
                disabled={isVoting}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ThumbsUp className="h-4 w-4" />
                {isVoting ? 'Voting...' : 'Vote Yes'}
              </button>
              <button
                onClick={() => handleVote(false)}
                disabled={isVoting}
                className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ThumbsDown className="h-4 w-4" />
                {isVoting ? 'Voting...' : 'Vote No'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Non-donor message */}
      {userDonationAmount === 0 && !milestone.completed && isVotingOpen && (
        <div className="px-6 py-4 bg-gray-50">
          <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <div>
              <div className="font-medium text-gray-900">Voting Restricted</div>
              <div className="text-sm text-gray-600">
                Only donors can vote on milestones. Make a donation to participate in the voting process.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
