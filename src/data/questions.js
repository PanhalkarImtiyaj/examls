// Default fallback data - will be replaced by Firebase data
export const testCategories = [
  {
    id: 'tet-exam',
    name: 'Teacher Eligibility Test',
    description: 'TET Exam - Complete preparation for teaching career',
    icon: 'bx-book-reader',
    totalQuestions: 25,
    timeLimit: 0, // No time limit
    difficulty: 'Medium'
  }
]

export const questionBank = {
  'tet-exam': [
    {
      id: 1,
      question: "According to Jean Piaget, at what age does a child typically enter the concrete operational stage?",
      options: ["2-7 years", "7-11 years", "11-15 years", "15+ years"],
      correctAnswer: 1,
      explanation: "The concrete operational stage occurs from approximately 7-11 years according to Piaget's theory of cognitive development."
    },
    {
      id: 2,
      question: "What is the main principle of inclusive education?",
      options: ["Separate schools for disabled children", "Education for all children together", "Only gifted children education", "Home schooling"],
      correctAnswer: 1,
      explanation: "Inclusive education means providing education to all children, including those with disabilities, in the same classroom."
    },
    {
      id: 3,
      question: "Which teaching method is most effective for primary school children?",
      options: ["Lecture method", "Activity-based learning", "Rote learning", "Memorization"],
      correctAnswer: 1,
      explanation: "Activity-based learning is most effective for primary school children as it engages them actively in the learning process."
    },
    {
      id: 4,
      question: "What does CCE stand for in education?",
      options: ["Continuous Comprehensive Evaluation", "Complete Child Education", "Creative Classroom Environment", "Cognitive Child Enhancement"],
      correctAnswer: 0,
      explanation: "CCE stands for Continuous and Comprehensive Evaluation, which assesses all aspects of student development."
    },
    {
      id: 5,
      question: "According to RTE Act 2009, what is the maximum class size for primary classes?",
      options: ["25 students", "30 students", "35 students", "40 students"],
      correctAnswer: 1,
      explanation: "According to the Right to Education Act 2009, the maximum class size for primary classes should be 30 students."
    },
    {
      id: 6,
      question: "What is the full form of NCERT?",
      options: ["National Council of Educational Research and Training", "National Committee of Educational Research and Training", "National Center of Educational Research and Training", "National Commission of Educational Research and Training"],
      correctAnswer: 0,
      explanation: "NCERT stands for National Council of Educational Research and Training."
    },
    {
      id: 7,
      question: "Which learning theory emphasizes the role of environment in shaping behavior?",
      options: ["Cognitive Theory", "Behaviorism", "Constructivism", "Humanism"],
      correctAnswer: 1,
      explanation: "Behaviorism emphasizes that learning is influenced by environmental factors and conditioning."
    },
    {
      id: 8,
      question: "What is the minimum age for admission to Class I according to RTE Act?",
      options: ["5 years", "6 years", "7 years", "8 years"],
      correctAnswer: 1,
      explanation: "According to RTE Act 2009, the minimum age for admission to Class I is 6 years."
    },
    {
      id: 9,
      question: "Which of the following is NOT a multiple intelligence according to Howard Gardner?",
      options: ["Musical Intelligence", "Emotional Intelligence", "Spatial Intelligence", "Logical-Mathematical Intelligence"],
      correctAnswer: 1,
      explanation: "Emotional Intelligence is not part of Howard Gardner's theory of Multiple Intelligences."
    },
    {
      id: 10,
      question: "What does the term 'Pedagogy' refer to?",
      options: ["Child psychology", "Art and science of teaching", "School management", "Curriculum development"],
      correctAnswer: 1,
      explanation: "Pedagogy refers to the art and science of teaching and educational methods."
    },
    {
      id: 11,
      question: "What is the primary objective of formative assessment?",
      options: ["To grade students", "To improve learning during instruction", "To compare students", "To promote students"],
      correctAnswer: 1,
      explanation: "Formative assessment is conducted during the learning process to provide feedback and improve learning."
    },
    {
      id: 12,
      question: "According to Vygotsky, what is the Zone of Proximal Development?",
      options: ["Area where child can learn independently", "Gap between actual and potential development", "Physical development zone", "Emotional development area"],
      correctAnswer: 1,
      explanation: "ZPD is the difference between what a child can do alone and what they can do with guidance."
    },
    {
      id: 13,
      question: "Which is the most important factor in classroom management?",
      options: ["Strict discipline", "Positive learning environment", "Punishment system", "Competition among students"],
      correctAnswer: 1,
      explanation: "A positive learning environment promotes better learning and reduces behavioral problems."
    },
    {
      id: 14,
      question: "What is the main purpose of lesson planning?",
      options: ["To fill time", "To organize teaching systematically", "To impress principal", "To follow textbook"],
      correctAnswer: 1,
      explanation: "Lesson planning helps organize teaching content and methods systematically for effective learning."
    },
    {
      id: 15,
      question: "According to Bloom's Taxonomy, which is the highest level of learning?",
      options: ["Analysis", "Synthesis", "Evaluation", "Application"],
      correctAnswer: 2,
      explanation: "In Bloom's original taxonomy, Evaluation is the highest level of cognitive learning."
    },
    {
      id: 16,
      question: "What does 'scaffolding' mean in education?",
      options: ["Building construction", "Temporary support for learning", "Punishment method", "Assessment technique"],
      correctAnswer: 1,
      explanation: "Scaffolding provides temporary support to help students achieve learning goals independently."
    },
    {
      id: 17,
      question: "Which teaching aid is most effective for visual learners?",
      options: ["Audio recordings", "Charts and diagrams", "Verbal explanations", "Written notes"],
      correctAnswer: 1,
      explanation: "Visual learners learn best through charts, diagrams, and other visual representations."
    },
    {
      id: 18,
      question: "What is the key principle of child-centered education?",
      options: ["Teacher is the authority", "Child's needs and interests are primary", "Curriculum is fixed", "Competition is essential"],
      correctAnswer: 1,
      explanation: "Child-centered education focuses on the individual needs, interests, and abilities of each child."
    },
    {
      id: 19,
      question: "Which method is best for teaching moral values?",
      options: ["Lecturing", "Storytelling and role modeling", "Punishment", "Memorization"],
      correctAnswer: 1,
      explanation: "Moral values are best taught through stories, examples, and role modeling by teachers."
    },
    {
      id: 20,
      question: "What is the main goal of primary education?",
      options: ["Academic excellence only", "Holistic development of child", "Preparing for exams", "Competition with peers"],
      correctAnswer: 1,
      explanation: "Primary education aims at the holistic development of children including cognitive, social, and emotional aspects."
    },
    {
      id: 21,
      question: "Which of the following is a characteristic of learner-centered approach?",
      options: ["Teacher dominance", "Student participation", "Rote memorization", "Strict discipline"],
      correctAnswer: 1,
      explanation: "Learner-centered approach emphasizes active student participation in the learning process."
    },
    {
      id: 22,
      question: "What does 'IQ' stand for?",
      options: ["Intelligence Quotient", "Individual Quality", "Intellectual Quantity", "Internal Question"],
      correctAnswer: 0,
      explanation: "IQ stands for Intelligence Quotient, which measures cognitive abilities."
    },
    {
      id: 23,
      question: "According to NEP 2020, what is the recommended teacher-student ratio for primary classes?",
      options: ["1:20", "1:30", "1:25", "1:35"],
      correctAnswer: 1,
      explanation: "NEP 2020 recommends a teacher-student ratio of 1:30 for primary classes."
    },
    {
      id: 24,
      question: "Which teaching method encourages critical thinking?",
      options: ["Lecture method", "Questioning technique", "Dictation method", "Copying method"],
      correctAnswer: 1,
      explanation: "Questioning technique encourages students to think critically and analyze information."
    },
    {
      id: 25,
      question: "What is the primary purpose of assessment in education?",
      options: ["To rank students", "To improve learning", "To punish students", "To compare schools"],
      correctAnswer: 1,
      explanation: "The primary purpose of assessment is to improve learning by providing feedback on student progress."
    }
  ]
}
