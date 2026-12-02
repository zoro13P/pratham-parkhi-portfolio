// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title VotingSystem
/// @notice Academic demonstration of a simple one-wallet-one-vote election.
contract VotingSystem {
    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }

    address public immutable admin;
    bool public electionStarted;
    bool public electionEnded;

    Candidate[] private candidates;
    mapping(address => bool) public hasVoted;

    event CandidateAdded(uint256 indexed candidateId, string name);
    event ElectionStarted();
    event ElectionEnded();
    event VoteCast(address indexed voter, uint256 indexed candidateId);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    modifier electionIsOpen() {
        require(electionStarted, "Election not started");
        require(!electionEnded, "Election already ended");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function addCandidate(string calldata name) external onlyAdmin {
        require(!electionStarted, "Election already started");
        require(bytes(name).length > 0, "Name cannot be empty");

        uint256 candidateId = candidates.length;
        candidates.push(Candidate({
            id: candidateId,
            name: name,
            voteCount: 0
        }));

        emit CandidateAdded(candidateId, name);
    }

    function startElection() external onlyAdmin {
        require(!electionStarted, "Election already started");
        require(candidates.length >= 2, "Add at least two candidates");

        electionStarted = true;
        emit ElectionStarted();
    }

    function vote(uint256 candidateId) external electionIsOpen {
        require(!hasVoted[msg.sender], "Wallet has already voted");
        require(candidateId < candidates.length, "Invalid candidate");

        hasVoted[msg.sender] = true;
        candidates[candidateId].voteCount += 1;

        emit VoteCast(msg.sender, candidateId);
    }

    function endElection() external onlyAdmin electionIsOpen {
        electionEnded = true;
        emit ElectionEnded();
    }

    function getCandidate(uint256 candidateId)
        external
        view
        returns (uint256 id, string memory name, uint256 voteCount)
    {
        require(candidateId < candidates.length, "Invalid candidate");
        Candidate storage candidate = candidates[candidateId];
        return (candidate.id, candidate.name, candidate.voteCount);
    }

    function getCandidateCount() external view returns (uint256) {
        return candidates.length;
    }
}
