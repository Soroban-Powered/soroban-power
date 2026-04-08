use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Vec, String, Map, Symbol, symbol_short};

// Data structures
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Milestone {
    pub id: u32,
    pub title: String,
    pub description: String,
    pub amount: i128,
    pub completed: bool,
    pub evidence_url: String,
    pub voting_deadline: u64,
    pub votes_yes: i128,
    pub votes_no: i128,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Campaign {
    pub ngo_address: Address,
    pub title: String,
    pub description: String,
    pub target_amount: i128,
    pub current_amount: i128,
    pub milestones: Vec<Milestone>,
    pub donors: Map<Address, i128>,
    pub created_at: u64,
    pub is_active: bool,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Vote {
    pub voter: Address,
    pub milestone_id: u32,
    pub vote: bool, // true for yes, false for no
    pub weight: i128,
    pub timestamp: u64,
}

// Contract storage keys
const CAMPAIGN: Symbol = symbol_short!("CAMPAIGN");
const VOTES: Symbol = symbol_short!("VOTES");

#[contract]
pub struct NgoTreasury;

#[contractimpl]
impl NgoTreasury {
    /// Initialize a new campaign
    pub fn initialize_campaign(
        env: Env,
        ngo_address: Address,
        title: String,
        description: String,
        target_amount: i128,
        milestones: Vec<Milestone>,
    ) -> u32 {
        // Verify NGO address is valid
        ngo_address.require_auth();

        // Create campaign
        let campaign = Campaign {
            ngo_address: ngo_address.clone(),
            title: title.clone(),
            description,
            target_amount,
            current_amount: 0,
            milestones,
            donors: Map::new(&env),
            created_at: env.ledger().timestamp(),
            is_active: true,
        };

        // Store campaign
        env.storage().instance().set(&CAMPAIGN, &campaign);
        
        // Return campaign ID (using timestamp as simple ID)
        env.ledger().timestamp()
    }

    /// Donate to a campaign
    pub fn donate(env: Env, donor: Address, amount: i128) {
        donor.require_auth();
        
        let mut campaign: Campaign = env.storage().instance()
            .get(&CAMPAIGN)
            .expect("Campaign not found");

        // Update campaign amount
        campaign.current_amount += amount;
        
        // Update donor record
        let current_donation = campaign.donors.get(donor.clone()).unwrap_or(0);
        campaign.donors.set(donor, current_donation + amount);

        // Store updated campaign
        env.storage().instance().set(&CAMPAIGN, &campaign);
    }

    /// Submit milestone for voting
    pub fn submit_milestone(
        env: Env,
        ngo_address: Address,
        milestone_id: u32,
        evidence_url: String,
    ) {
        ngo_address.require_auth();
        
        let mut campaign: Campaign = env.storage().instance()
            .get(&CAMPAIGN)
            .expect("Campaign not found");

        // Verify NGO owns this campaign
        if campaign.ngo_address != ngo_address {
            panic!("Unauthorized: Only campaign owner can submit milestones");
        }

        // Find and update milestone
        let mut milestone_found = false;
        for milestone in campaign.milestones.iter() {
            if milestone.id == milestone_id {
                milestone_found = true;
                // In a real implementation, we'd update the milestone
                // For now, this is a placeholder
                break;
            }
        }

        if !milestone_found {
            panic!("Milestone not found");
        }

        // Set voting deadline (7 days from now)
        let voting_deadline = env.ledger().timestamp() + 7 * 24 * 60 * 60;

        // Store updated campaign
        env.storage().instance().set(&CAMPAIGN, &campaign);
    }

    /// Vote on a milestone
    pub fn vote(
        env: Env,
        voter: Address,
        milestone_id: u32,
        vote: bool,
    ) {
        voter.require_auth();
        
        let campaign: Campaign = env.storage().instance()
            .get(&CAMPAIGN)
            .expect("Campaign not found");

        // Verify voter is a donor
        let donation_amount = campaign.donors.get(voter.clone())
            .expect("Only donors can vote");

        // Record vote
        let vote_record = Vote {
            voter: voter.clone(),
            milestone_id,
            vote,
            weight: donation_amount,
            timestamp: env.ledger().timestamp(),
        };

        let mut votes: Vec<Vote> = env.storage().instance()
            .get(&VOTES)
            .unwrap_or(Vec::new(&env));
        
        votes.push_back(vote_record);
        env.storage().instance().set(&VOTES, &votes);
    }

    /// Release funds for an approved milestone
    pub fn release_funds(
        env: Env,
        ngo_address: Address,
        milestone_id: u32,
    ) {
        ngo_address.require_auth();
        
        let mut campaign: Campaign = env.storage().instance()
            .get(&CAMPAIGN)
            .expect("Campaign not found");

        // Verify NGO owns this campaign
        if campaign.ngo_address != ngo_address {
            panic!("Unauthorized: Only campaign owner can release funds");
        }

        // Get votes for this milestone
        let votes: Vec<Vote> = env.storage().instance()
            .get(&VOTES)
            .unwrap_or(Vec::new(&env));

        let mut total_yes = 0i128;
        let mut total_no = 0i128;

        for vote in votes.iter() {
            if vote.milestone_id == milestone_id {
                if vote.vote {
                    total_yes += vote.weight;
                } else {
                    total_no += vote.weight;
                }
            }
        }

        // Check if vote passed (simple majority)
        if total_yes > total_no {
            // Find milestone and mark as completed
            for milestone in campaign.milestones.iter() {
                if milestone.id == milestone_id {
                    // Transfer milestone amount to NGO
                    // Note: In a real implementation, you'd transfer actual tokens
                    campaign.current_amount -= milestone.amount;
                    break;
                }
            }

            // Store updated campaign
            env.storage().instance().set(&CAMPAIGN, &campaign);
        } else {
            panic!("Milestone not approved by majority vote");
        }
    }

    /// Get campaign information
    pub fn get_campaign(env: Env) -> Campaign {
        env.storage().instance()
            .get(&CAMPAIGN)
            .expect("Campaign not found")
    }

    /// Get votes for a milestone
    pub fn get_milestone_votes(env: Env, milestone_id: u32) -> Vec<Vote> {
        let all_votes: Vec<Vote> = env.storage().instance()
            .get(&VOTES)
            .unwrap_or(Vec::new(&env));

        let mut milestone_votes = Vec::new(&env);
        for vote in all_votes.iter() {
            if vote.milestone_id == milestone_id {
                milestone_votes.push_back(vote.clone());
            }
        }

        milestone_votes
    }
}
