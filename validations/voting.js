import { body, param, validationResult } from 'express-validator';


// Reusable middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array()
    });
  }

  next();
};


// VOTER SIGNUP VALIDATION
const voterSignupValidation = [

  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Must contain one uppercase letter')
    .matches(/[a-z]/).withMessage('Must contain one lowercase letter')
    .matches(/\d/).withMessage('Must contain one number')
    .matches(/[!@#$%^&*()]/).withMessage('Must contain one special character'),

  body('confirmPassword')
    .notEmpty().withMessage('Confirm password is required'),

  handleValidationErrors
];


// LOGIN VALIDATION
const voterLoginValidation = [

  body('email')
    .isEmail().withMessage('Invalid email format'),

  body('password')
    .notEmpty().withMessage('Password is required'),

  handleValidationErrors
];

//Add voter
const addVoterValidation = [

  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),

  handleValidationErrors
];

//  UPDATE VOTER VALIDATION
const updateVoterValidation = [

  body('id')
    .notEmpty().withMessage('Voter ID is required')
    .isMongoId().withMessage('Invalid Voter ID'),

  body('name')
    .optional()
    .trim()
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('email')
    .optional()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  handleValidationErrors
];

//Delete Voter
const deleteVoterValidation = [

  body('id')
    .notEmpty().withMessage('Voter ID is required')
    .isMongoId().withMessage('Invalid Voter ID'),

  handleValidationErrors
];

// GET VOTER BY ID VALIDATION
const getVoterByIdValidation = [

  body('id')
    .notEmpty().withMessage('Voter ID is required')
    .isMongoId().withMessage('Invalid Voter ID'),

  handleValidationErrors
];

//  REGISTER CANDIDATE VALIDATION
const registerCandidateValidation = [

  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('party')
    .trim()
    .notEmpty().withMessage('Party name is required'),

  body('email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  body('mobile')
    .notEmpty().withMessage('Mobile number is required')
    .isLength({ min: 10, max: 10 }).withMessage('Mobile must be 10 digits')
    .isNumeric().withMessage('Mobile must contain only numbers'),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Must contain one uppercase letter')
    .matches(/[a-z]/).withMessage('Must contain one lowercase letter')
    .matches(/\d/).withMessage('Must contain one number')
    .matches(/[!@#$%^&*()]/).withMessage('Must contain one special character'),

  handleValidationErrors
];

//  LOGIN VALIDATION
const loginCandidateValidation = [

  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Password is required'),

  handleValidationErrors
];

// GET CANDIDATE BY ID VALIDATION
const getCandidateByIdValidation = [

  body('id')
    .notEmpty().withMessage('Candidate ID is required')
    .isMongoId().withMessage('Invalid Candidate ID'),

  handleValidationErrors
];

// ✅ UPDATE CANDIDATE VALIDATION
const updateCandidateValidation = [

  body('id')
    .notEmpty().withMessage('Candidate ID is required')
    .isMongoId().withMessage('Invalid Candidate ID'),

  body('name')
    .optional()
    .trim()
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('party')
    .optional()
    .trim()
    .notEmpty().withMessage('Party name cannot be empty'),

  body('email')
    .optional()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  body('mobile')
    .optional()
    .isLength({ min: 10, max: 10 }).withMessage('Mobile must be 10 digits')
    .isNumeric().withMessage('Mobile must contain only numbers'),

  handleValidationErrors
];

// DELETE CANDIDATE VALIDATION
const deleteCandidateValidation = [

  body('id')
    .notEmpty().withMessage('Candidate ID is required')
    .isMongoId().withMessage('Invalid Candidate ID'),

  handleValidationErrors
];

// ADD CANDIDATE VALIDATION
const addCandidateValidation = [

  body('name')
    .trim()
    .notEmpty().withMessage('Candidate name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('party')
    .trim()
    .notEmpty().withMessage('Party name is required'),

  body('email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),

  body('mobile')
    .notEmpty().withMessage('Mobile number is required')
    .isLength({ min: 10, max: 10 }).withMessage('Mobile must be 10 digits')
    .isNumeric().withMessage('Mobile must contain only numbers'),

  handleValidationErrors
];


// CAST VOTE VALIDATION
const castVoteValidation = [

  body('candidateId')
    .notEmpty().withMessage('Candidate ID is required')
    .isMongoId().withMessage('Invalid candidate ID format'),

  handleValidationErrors
];


// CANDIDATE ID VALIDATION (FOR PARAM)
const validateCandidateId = [

  param('id')
    .isMongoId().withMessage('Invalid candidate ID'),

  handleValidationErrors
];


export {
 voterSignupValidation,
voterLoginValidation,
addVoterValidation,
updateVoterValidation,
deleteVoterValidation,
getVoterByIdValidation,
registerCandidateValidation,
loginCandidateValidation,
getCandidateByIdValidation,
updateCandidateValidation,
deleteCandidateValidation,
addCandidateValidation,
castVoteValidation,
validateCandidateId
};