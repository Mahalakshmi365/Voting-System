import Voter from '../models/voter.js'
import Candidate from '../models/candidate.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { sendWinnerEmail } from "../utilities/mail.js"
import Vote from "../models/Vote.js";


// 1. REGISTER VOTER
const registerVoter = async (req, res) => {
    try {

        const { name, email, password, confirmPassword } = req.body

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" })
        }

        const existingVoter = await Voter.findOne({ email })

        if (existingVoter) {
            return res.status(400).json({ message: "Email already registered" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const voter = new Voter({
            name,
            email,
            password: hashedPassword
        })

        await voter.save()

        res.status(201).json({
            message: "Voter registered successfully"
        })

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}


// 2. LOGIN VOTER
const loginVoter = async (req, res) => {

    const { email, password } = req.body

    try {

        const voter = await Voter.findOne({ email })

        if (!voter) {
            return res.status(404).json({ message: "Voter not found" })
        }

        const isMatch = await bcrypt.compare(password, voter.password)

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" })
        }
        console.log("JWT SECRET:", process.env.JWT_SECRET)
        const token = jwt.sign(
            { id: voter._id, email: voter.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.status(200).json({
            message: "Login successful",
            token
        })

    } catch (error) {
        res.status(500).json({ message: "Login error", error: error.message })
    }
}

 const getVoters = async (req, res) => {
    try {
        const voters = await Voter.find();
        res.status(200).json(voters);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getVoterById = async (req, res) => {
    try {
        const { id } = req.body; 

        const voter = await Voter.findById(id);

        if (!voter) {
            return res.status(404).json({ message: "Voter not found" });
        }

        res.status(200).json(voter);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateVoter = async (req, res) => {
    try {
        const { id, name, email } = req.body;   

        const voter = await Voter.findByIdAndUpdate(
            id,                                
            { name, email },
            { new: true }
        );

        if (!voter) {
            return res.status(404).json({ message: "Voter not found" });
        }

        res.status(200).json({
            message: "Voter updated successfully",
            voter
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteVoter = async (req, res) => {
    try {
        const { id } = req.body;  

        const voter = await Voter.findByIdAndDelete(id); 

        if (!voter) {
            return res.status(404).json({ message: "Voter not found" });
        }

        res.status(200).json({ message: "Voter deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 3. ADD CANDIDATE
const addCandidate = async (req, res) => {
    try {
        const { name, party, email, mobile } = req.body;

        
        if (!name || !party || !email || !mobile) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

      
        const existingCandidate = await Candidate.findOne({ email });

        if (existingCandidate) {
            return res.status(400).json({
                message: "Candidate already exists with this email"
            });
        }

        
        const candidate = new Candidate({
            name,
            party,
            email,
            mobile
        });

        await candidate.save();

        res.status(201).json({
            message: "Candidate added successfully",
            candidate
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding candidate",
            error: error.message
        });
    }
};


// 4. VIEW CANDIDATES
const viewCandidates = async (req, res) => {

    try {

        const candidates = await Candidate.find()

        res.status(200).json(candidates)

    } catch (error) {

        res.status(500).json({ message: "Error fetching candidates", error })

    }

}


// 5. CAST VOTE
const castVote = async (req, res) => {
  try {
    const voterId = req.voter.id;
    const { candidateId } = req.body;


    const voter = await Voter.findById(voterId);
    if (!voter) {
      return res.status(404).json({ message: "Voter not found" });
    }

    if (voter.hasVoted) {
      return res.status(400).json({ message: "You already voted" });
    }

   
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    // ✅ CREATE VOTE 
    const vote = new Vote({
      voter: voterId,
      candidate: candidateId
    });

    await vote.save();

  
    candidate.voteCount += 1;
    await candidate.save();

 
    voter.hasVoted = true;
    await voter.save();

    res.status(200).json({ message: "Vote cast successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Voting error",
      error: error.message
    });
  }
};

 const getVotes = async (req, res) => {
    try {
        const votes = await Vote.find()
            .populate("voter", "name email")
            .populate("candidate", "name party");

        res.status(200).json(votes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 6. VIEW RESULTS
const viewResults = async (req, res) => {

    try {

        const candidates = await Candidate.find()

        if (candidates.length === 0) {
            return res.status(404).json({
                message: "No candidates found"
            })
        }

        // find winner
        const winner = candidates.reduce((prev, current) =>
            (prev.voteCount > current.voteCount) ? prev : current
        )

        // send email to winner
        await sendWinnerEmail(
            winner.email,
            winner.name,
            winner.party,
            winner.voteCount
        )

        res.status(200).json({
            message: "Election result calculated",
            winner
        })

    } catch (error) {

        res.status(500).json({
            message: "Error fetching results",
            error: error.message
        })

    }

}

const registerCandidate = async (req, res) => {

    try {

        const { name, party, email, mobile, password } = req.body

        // check existing candidate
        const existingCandidate = await Candidate.findOne({ email })

        if (existingCandidate) {
            return res.status(400).json({
                message: "Candidate already registered"
            })
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // create candidate
        const candidate = new Candidate({
            name,
            party,
            email,
            mobile,
            password: hashedPassword
        })

        await candidate.save()

        res.status(201).json({
            message: "Candidate registered successfully",
            candidate
        })

    } catch (error) {

        res.status(500).json({
            message: "Error registering candidate",
            error: error.message
        })

    }

}


// CANDIDATE LOGIN
const loginCandidate = async (req, res) => {

    try {

        const { email, password } = req.body

        // find candidate
        const candidate = await Candidate.findOne({ email })

        if (!candidate) {
            return res.status(404).json({
                message: "Candidate not found"
            })
        }

        // compare password
        const isMatch = await bcrypt.compare(password, candidate.password)

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            })
        }

        // generate token
        const token = jwt.sign(
            {
                id: candidate._id,
                email: candidate.email,
                role: "candidate"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.status(200).json({
            message: "Candidate login successful",
            token
        })

    } catch (error) {

        res.status(500).json({
            message: "Login error",
            error: error.message
        })

    }

}

 const getCandidateById = async (req, res) => {
    try {
         const { id } = req.body;

        const candidate=await Candidate.findById(id);

        if (!candidate) {
            return res.status(404).json({ message: "Candidate not found" });
        }

        res.status(200).json(candidate);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

 const updateCandidate = async (req, res) => {
    try {
        const {id, name, party, email, mobile } = req.body;

        const candidate = await Candidate.findByIdAndUpdate(
            id,
            { name, party, email, mobile },
            { new: true }
        );

        if (!candidate) {
            return res.status(404).json({ message: "Candidate not found" });
        }

        res.status(200).json({
            message: "Candidate updated successfully",
            candidate
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

 const deleteCandidate = async (req, res) => {
    try {
        const{id}=req.body

        const candidate = await Candidate.findByIdAndDelete(id);

        if (!candidate) {
            return res.status(404).json({ message: "Candidate not found" });
        }

        res.status(200).json({ message: "Candidate deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const addVoter = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 🔍 Validation
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 🔍 Check existing voter
        const existingVoter = await Voter.findOne({ email });

        if (existingVoter) {
            return res.status(400).json({
                message: "Voter already exists"
            });
        }

        // ✅ Create voter
        const voter = new Voter({
            name,
            email,
            password   // (you can hash later if needed)
        });

        await voter.save();

        res.status(201).json({
            message: "Voter registered successfully",
            voter
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding voter",
            error: error.message
        });
    }
}

const adminSignup = async (req, res) => {

    try {

        const { name, email, password } = req.body

        const existingAdmin = await Admin.findOne({ email })

        if (existingAdmin) {
            return res.status(400).json({
                message: "Admin already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const admin = new Admin({
            name,
            email,
            password: hashedPassword
        })

        await admin.save()

        res.status(201).json({
            message: "Admin registered successfully"
        })

    } catch (error) {

        res.status(500).json({
            message: "Signup error",
            error: error.message
        })

    }

}

const adminLogin = async (req, res) => {

    try {

        const { email, password } = req.body

        const admin = await Admin.findOne({ email })

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            })
        }

        const isMatch = await bcrypt.compare(password, admin.password)

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            })
        }

        const token = jwt.sign(
            {
                id: admin._id,
                role: "admin"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.status(200).json({
            message: "Admin login successful",
            token
        })

    } catch (error) {

        res.status(500).json({
            message: "Login error",
            error: error.message
        })

    }

}




export {
    registerVoter,
    loginVoter,
    addCandidate,
    viewCandidates,
    updateCandidate,
    castVote,
    viewResults,
    registerCandidate,
    loginCandidate,
    adminSignup,
    adminLogin,
    getCandidateById,
    getVotes,
    updateVoter,
    getVoterById,
    getVoters,
    deleteCandidate,
    deleteVoter,
    addVoter
}