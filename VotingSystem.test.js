const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VotingSystem", function () {
  async function deployFixture() {
    const [admin, voter1, voter2, outsider] = await ethers.getSigners();
    const VotingSystem = await ethers.getContractFactory("VotingSystem");
    const voting = await VotingSystem.deploy();
    await voting.waitForDeployment();

    await voting.addCandidate("Candidate A");
    await voting.addCandidate("Candidate B");

    return { voting, admin, voter1, voter2, outsider };
  }

  it("sets the deployer as admin", async function () {
    const { voting, admin } = await deployFixture();
    expect(await voting.admin()).to.equal(admin.address);
  });

  it("allows admin to add candidates before the election", async function () {
    const { voting } = await deployFixture();
    expect(await voting.getCandidateCount()).to.equal(2);
    const candidate = await voting.getCandidate(0);
    expect(candidate.name).to.equal("Candidate A");
  });

  it("does not allow a non-admin to add candidates", async function () {
    const { voting, voter1 } = await deployFixture();
    await expect(
      voting.connect(voter1).addCandidate("Candidate C")
    ).to.be.revertedWith("Only admin");
  });

  it("requires at least two candidates before starting", async function () {
    const [admin] = await ethers.getSigners();
    const VotingSystem = await ethers.getContractFactory("VotingSystem");
    const voting = await VotingSystem.deploy();
    await expect(voting.startElection()).to.be.revertedWith(
      "Add at least two candidates"
    );
  });

  it("allows a wallet to vote once", async function () {
    const { voting, voter1 } = await deployFixture();
    await voting.startElection();
    await voting.connect(voter1).vote(0);

    expect(await voting.hasVoted(voter1.address)).to.equal(true);
    const candidate = await voting.getCandidate(0);
    expect(candidate.voteCount).to.equal(1);

    await expect(
      voting.connect(voter1).vote(1)
    ).to.be.revertedWith("Wallet has already voted");
  });

  it("rejects invalid candidate IDs", async function () {
    const { voting, voter1 } = await deployFixture();
    await voting.startElection();
    await expect(
      voting.connect(voter1).vote(99)
    ).to.be.revertedWith("Invalid candidate");
  });

  it("prevents voting after the election ends", async function () {
    const { voting, voter1, admin } = await deployFixture();
    await voting.startElection();
    await voting.connect(admin).endElection();

    await expect(
      voting.connect(voter1).vote(0)
    ).to.be.revertedWith("Election already ended");
  });

  it("prevents non-admins from ending the election", async function () {
    const { voting, voter1 } = await deployFixture();
    await voting.startElection();
    await expect(
      voting.connect(voter1).endElection()
    ).to.be.revertedWith("Only admin");
  });
});
