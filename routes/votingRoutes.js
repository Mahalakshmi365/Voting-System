import express from 'express';

import {
  registerVoter,
  loginVoter,
  addCandidate,
  viewCandidates,
  castVote,
  viewResults,
  registerCandidate,
  loginCandidate,
  adminSignup,
  adminLogin,
  getCandidateById,
  updateCandidate,
  deleteCandidate,
  getVoters,
  getVoterById,
  updateVoter,
  deleteVoter,
  getVotes,
  addVoter

} from '../controllers/votingController.js';

import { verifyToken } from '../middleware/authmiddleware.js';

const router = express.Router();




// VOTER REGISTER
router.post('/register', registerVoter);


// VOTER LOGIN
router.post('/login', loginVoter);


// ADD CANDIDATE (Admin purpose usually)
router.post('/add-candidate', verifyToken, addCandidate);


// VIEW ALL CANDIDATES
router.get('/candidates', verifyToken, viewCandidates);


// CAST VOTE
router.post('/vote', verifyToken, castVote);


// VIEW ELECTION RESULTS
router.get('/results', verifyToken, viewResults);

router.post("/candidate/register", registerCandidate);

router.post("/candidate/login", loginCandidate);

router.post("/admin/signup", adminSignup);

router.post("/admin/login", adminLogin);

// Get all voters
router.get("/voters", getVoters);

// Get single voter (ID in body)
router.post("/voters/get", getVoterById);

// Update voter
router.put("/voters/update", updateVoter);

// Delete voter
router.delete("/voters/delete", deleteVoter);


// Get candidate by ID
router.post("/candidates/get", getCandidateById);

// Update candidate
router.put("/candidates/update", updateCandidate);

// Delete candidate
router.delete("/candidates/delete", deleteCandidate);

router.get("/votes", getVotes);

router.post("/voters/register", addVoter);




export default router;