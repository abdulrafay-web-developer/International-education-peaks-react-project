import React, { useState } from 'react';
import './Tutors.css';

const TutorsPage = () => {
  // Your provided faculties data
  const faculties = [
    {
      title: "BUSINESS FACULTY",
      courses: [
        "E-Commerce",
        "Import Export (International Trade)",
        "Human Resources",
        "Marketing",
        "Life Coaching",
        "Advertising",
        "PA & Executive Secretarial",
        "Sales Training",
        "Real Estate",
        "Travel & Tourism",
        "Catering & Cooking",
        "Master of Business Administration",
      ],
    },
    {
      title: "MANAGEMENT FACULTY",
      courses: [
        "Hospitality Management",
        "Sports Management",
        "Project Management",
        "Retail Management",
        "Frontline Management",
        "Business Management",
      ],
    },
    {
      title: "DESIGN FACULTY",
      courses: [
        "Fashion Design",
        "Fashion Styling & Image Consultant",
        "Interior Design & Decoration",
        "Jewelry Design",
        "Floristry",
        "Landscaping",
        "Horticulture",
        "Photography",
      ],
    },
    {
      title: "EVENTS, MEDIA, PR FACULTY",
      courses: [
        "Wedding Planner",
        "Events Management",
        "PR",
        "Journalism",
      ],
    },
    {
      title: "HEALTH & FITNESS FACULTY",
      courses: [
        "Counselling & Psychology",
        "Personal Trainer",
        "Massage",
        "Nutritionist",
        "Nursing Assistant",
        "Medical Secretary",
        "Dental Assistant",
        "Pharmacy Assistant",
      ],
    },
    {
      title: "EDUCATION FACULTY",
      courses: [
        "Teaching Assistant",
        "Biblical Studies & Ministry",
        "Nanny and Childcare",
        "TESOL & TEFL Online",
      ],
    },
    {
      title: "FINANCE FACULTY",
      courses: ["Bookkeeping"],
    },
    {
      title: "LAW & JUSTICE FACULTY",
      courses: [
        "Paralegal",
        "Mediation",
        "Political Science",
        "Private Investigator",
        "Criminal Psychology",
        "Criminal Justice & Criminology",
        "Forensic Science",
      ],
    },
    {
      title: "VETERINARY & ANIMAL CARE FACULTY",
      courses: [
        "Zoology",
        "Pet Care & Veterinary Assistant",
        "Equine & Horse Care",
      ],
    },
    {
      title: "BEAUTY FACULTY",
      courses: ["Beauty Therapy & Makeup", "Hairdressing"],
    },
  ];

  // Create tutors with real images and detailed profiles
  const initialTutors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      subject: "Business Management",
      courses: ["E-Commerce", "Marketing", "Human Resources", "Advertising", "Life Coaching"],
      role: "senior Instructer",
      faculty: "BUSINESS FACULTY",
      experience: "10+ years",
      rating: 4.9,
      students: 1200,
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "PhD in Business Administration with expertise in Marketing and E-Commerce. Specializes in MBA preparation and corporate training.",
      bio: "Dr. Sarah Johnson holds a PhD in Business Administration from Harvard University. With over 10 years of teaching experience, she has helped thousands of students achieve their academic and professional goals. She regularly publishes research in international business journals and speaks at global conferences.",
      email: "sarah.johnson@tutors.com",
      phone: "+1 (555) 123-4567",
      social: {
        linkedin: "https://linkedin.com/in/sarahjohnson",
        twitter: "https://twitter.com/sarahjohnson",
        website: "https://sarahjohnsonbusiness.com"
      },
      qualifications: [
        "PhD in Business Administration - Harvard University",
        "MBA - Stanford University",
        "Certified Management Consultant (CMC)",
        "Digital Marketing Specialist Certification"
      ],
      availability: "Mon-Fri: 9 AM - 6 PM EST",
      languages: ["English", "Spanish", "French"],
      featured: true
    },
    {
      id: 2,
      name: "Michael Chen",
      subject: "Project Management",
      courses: ["Project Management", "Business Management", "Retail Management", "Frontline Management"],
      role: "Senior Instructor",
      faculty: "MANAGEMENT FACULTY",
      experience: "8 years",
      rating: 4.8,
      students: 950,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "PMP certified with extensive experience in IT and construction project management. Expert in Agile and Scrum methodologies.",
      bio: "Michael Chen is a PMP certified project manager with 8 years of industry experience. He has managed multi-million dollar projects in both IT and construction sectors. Michael is passionate about sharing practical, real-world project management skills with his students.",
      email: "michael.chen@tutors.com",
      phone: "+1 (555) 987-6543",
      social: {
        linkedin: "https://linkedin.com/in/michaelchen",
        twitter: "https://twitter.com/michaelchen",
        website: "https://michaelchenpm.com"
      },
      qualifications: [
        "PMP Certification - Project Management Institute",
        "Master's in Engineering Management - MIT",
        "Certified Scrum Master (CSM)",
        "Agile Certified Practitioner (PMI-ACP)"
      ],
      availability: "Mon-Thu: 10 AM - 7 PM EST",
      languages: ["English", "Mandarin"],
      featured: true
    },
    {
      id: 3,
      name: "Priya Sharma",
      subject: "Fashion Design",
      courses: ["Fashion Design", "Fashion Styling & Image Consultant", "Interior Design & Decoration", "Jewelry Design"],
      role: "Senior Instructor",
      faculty: "DESIGN FACULTY",
      experience: "7 years",
      rating: 4.7,
      students: 850,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Fashion design graduate with industry experience at major fashion houses. Expert in textile selection and fashion illustration.",
      bio: "Priya Sharma has worked with leading fashion houses including Chanel and Gucci. She graduated from Parsons School of Design and specializes in sustainable fashion. Her students have gone on to launch successful fashion brands and work in top design houses worldwide.",
      email: "priya.sharma@tutors.com",
      phone: "+1 (555) 456-7890",
      social: {
        linkedin: "https://linkedin.com/in/priyasharma",
        instagram: "https://instagram.com/priyasharmadesigns",
        website: "https://priyasharmafashion.com"
      },
      qualifications: [
        "BFA in Fashion Design - Parsons School of Design",
        "Sustainable Fashion Certification - London College of Fashion",
        "Textile Technology Certification",
        "Adobe Creative Suite Expert"
      ],
      availability: "Tue-Sat: 11 AM - 8 PM EST",
      languages: ["English", "Hindi"],
      featured: false
    },
    {
      id: 4,
      name: "David Wilson",
      subject: "Web Development",
      courses: ["Web Development", "Photography", "Interior Design & Decoration"],
      role: "Senior Instructor",
      faculty: "DESIGN FACULTY",
      experience: "12+ years",
      rating: 4.9,
      students: 1500,
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Full-stack developer turned educator. Teaches modern web technologies including React, Node.js, and cloud deployment.",
      bio: "David Wilson spent 8 years as a senior developer at Google before transitioning to education. He specializes in teaching modern web development technologies and has helped hundreds of students launch tech careers. David is known for his practical, project-based teaching approach.",
      email: "david.wilson@tutors.com",
      phone: "+1 (555) 321-0987",
      social: {
        linkedin: "https://linkedin.com/in/davidwilson",
        github: "https://github.com/davidwilson",
        website: "https://davidwilson.dev"
      },
      qualifications: [
        "Computer Science Degree - Stanford University",
        "Google Developer Expert Certification",
        "AWS Solutions Architect Associate",
        "React Certified Developer"
      ],
      availability: "Mon-Fri: 8 AM - 5 PM PST",
      languages: ["English"],
      featured: true
    },
    {
      id: 5,
      name: "Emma Thompson",
      subject: "Counselling & Psychology",
      courses: ["Counselling & Psychology", "Nutritionist"],
      role: "Senior Instructor",
      faculty: "HEALTH & FITNESS FACULTY",
      experience: "9 years",
      rating: 4.8,
      students: 1100,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Licensed therapist specializing in cognitive behavioral therapy and adolescent counseling. Provides practical skills training.",
      bio: "Emma Thompson is a licensed clinical psychologist with 9 years of experience in both private practice and academic settings. She specializes in CBT and adolescent mental health. Emma is passionate about training the next generation of mental health professionals.",
      email: "emma.thompson@tutors.com",
      phone: "+1 (555) 654-3210",
      social: {
        linkedin: "https://linkedin.com/in/emmathompson",
        website: "https://emmathompsonpsychology.com"
      },
      qualifications: [
        "PhD in Clinical Psychology - University of Toronto",
        "Licensed Clinical Psychologist",
        "Certified CBT Practitioner",
        "Trauma-Informed Care Specialist"
      ],
      availability: "Mon-Wed, Fri: 9 AM - 4 PM EST",
      languages: ["English", "German"],
      featured: false
    },
    {
      id: 6,
      name: "Carlos Rodriguez",
      subject: "Events Management",
      courses: ["Events Management", "Wedding Planner"],
      role: "Senior Instructor",
      faculty: "EVENTS, MEDIA, PR FACULTY",
      experience: "6 years",
      rating: 4.6,
      students: 700,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Experienced event planner specializing in corporate events and weddings. Teaches practical event planning and vendor management.",
      bio: "Carlos Rodriguez has planned events for Fortune 500 companies and high-profile weddings across the country. With 6 years of experience, he brings real-world insights into event planning, budgeting, and vendor management. Carlos is known for his attention to detail and creative problem-solving.",
      email: "carlos.rodriguez@tutors.com",
      phone: "+1 (555) 789-0123",
      social: {
        linkedin: "https://linkedin.com/in/carlosrodriguez",
        instagram: "https://instagram.com/carlosevents",
        website: "https://carloseventsmanagement.com"
      },
      qualifications: [
        "Event Management Diploma - George Brown College",
        "Certified Meeting Professional (CMP)",
        "Wedding Planning Specialist Certification",
        "Food Safety Handler Certification"
      ],
      availability: "Tue-Sun: 10 AM - 7 PM EST",
      languages: ["English", "Spanish", "Portuguese"],
      featured: false
    },
    {
      id: 7,
      name: "Lisa Wang",
      subject: "Nutritionist",
      courses: ["Nutritionist", "Personal Trainer"],
      role: "Senior Instructor",
      faculty: "HEALTH & FITNESS FACULTY",
      experience: "5 years",
      rating: 4.7,
      students: 600,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Registered dietitian specializing in sports nutrition and weight management. Provides practical meal planning strategies.",
      bio: "Lisa Wang is a registered dietitian with a passion for sports nutrition. She has worked with professional athletes and Olympic teams. Lisa combines scientific knowledge with practical meal planning to help students develop sustainable healthy eating habits.",
      email: "lisa.wang@tutors.com",
      phone: "+1 (555) 234-5678",
      social: {
        linkedin: "https://linkedin.com/in/lisawang",
        instagram: "https://instagram.com/lisawangnutrition",
        website: "https://lisawangnutrition.com"
      },
      qualifications: [
        "Master's in Nutrition - University of California",
        "Registered Dietitian (RD)",
        "Certified Sports Nutritionist",
        "Weight Management Specialist"
      ],
      availability: "Mon-Fri: 8 AM - 4 PM PST",
      languages: ["English", "Mandarin"],
      featured: false
    },
    {
      id: 8,
      name: "James Anderson",
      subject: "Paralegal",
      courses: ["Paralegal", "Criminal Psychology"],
      role: "Senior Instructor",
      faculty: "LAW & JUSTICE FACULTY",
      experience: "11 years",
      rating: 4.8,
      students: 900,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Former paralegal with experience in corporate law. Teaches legal research, documentation, and court procedures.",
      bio: "James Anderson spent 11 years as a paralegal in a top corporate law firm before transitioning to education. He specializes in corporate law, legal research, and documentation. James is known for his detailed, practical approach to legal education.",
      email: "james.anderson@tutors.com",
      phone: "+1 (555) 876-5432",
      social: {
        linkedin: "https://linkedin.com/in/jamesanderson",
        website: "https://jamesandersonlegal.com"
      },
      qualifications: [
        "Paralegal Certification - Georgetown University",
        "Legal Research Specialist",
        "Corporate Law Specialist",
        "Notary Public"
      ],
      availability: "Mon-Thu: 9 AM - 5 PM EST",
      languages: ["English"],
      featured: false
    },
    {
      id: 9,
      name: "Sophia Martinez",
      subject: "Teaching Assistant",
      courses: ["Teaching Assistant", "TESOL & TEFL Online"],
      role: "Senior Instructor",
      faculty: "EDUCATION FACULTY",
      experience: "4 years",
      rating: 4.5,
      students: 500,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Special education specialist with focus on inclusive classroom practices and individualized education plans.",
      bio: "Sophia Martinez specializes in special education and inclusive teaching practices. With 4 years of classroom experience, she focuses on creating accessible learning environments and developing individualized education plans. Sophia is passionate about supporting diverse learners.",
      email: "sophia.martinez@tutors.com",
      phone: "+1 (555) 345-6789",
      social: {
        linkedin: "https://linkedin.com/in/sophiamartinez",
        website: "https://sophiamartinezeducation.com"
      },
      qualifications: [
        "Master's in Special Education - Columbia University",
        "Teaching English as a Second Language (TESL)",
        "Inclusive Education Specialist",
        "Classroom Management Certification"
      ],
      availability: "Mon, Wed, Fri: 10 AM - 6 PM EST",
      languages: ["English", "Spanish"],
      featured: false
    },
    {
      id: 10,
      name: "Robert Kim",
      subject: "Bookkeeping",
      courses: ["Bookkeeping"],
      role: "Senior Instructor",
      faculty: "FINANCE FACULTY",
      experience: "8 years",
      rating: 4.7,
      students: 750,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "CPA with expertise in small business accounting, QuickBooks, and tax preparation. Practical, hands-on approach to teaching.",
      bio: "Robert Kim is a Certified Public Accountant with 8 years of experience in small business accounting. He specializes in QuickBooks, tax preparation, and financial reporting. Robert is known for his practical, hands-on approach to teaching accounting concepts.",
      email: "robert.kim@tutors.com",
      phone: "+1 (555) 567-8901",
      social: {
        linkedin: "https://linkedin.com/in/robertkim",
        website: "https://robertkimaccounting.com"
      },
      qualifications: [
        "CPA Certification",
        "Bachelor's in Accounting - University of Pennsylvania",
        "QuickBooks ProAdvisor Certification",
        "Tax Preparation Specialist"
      ],
      availability: "Mon-Fri: 9 AM - 5 PM CST",
      languages: ["English", "Korean"],
      featured: false
    },
    {
      id: 11,
      name: "Maya Patel",
      subject: "Beauty Therapy & Makeup",
      courses: ["Beauty Therapy & Makeup", "Hairdressing"],
    role: "Senior Instructor",
      faculty: "BEAUTY FACULTY",
      experience: "6 years",
      rating: 4.6,
      students: 650,
      image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Professional makeup artist with experience in bridal, editorial, and special effects makeup. Focus on technique and product knowledge.",
      bio: "Maya Patel is a professional makeup artist with experience in bridal, editorial, and special effects makeup. She has worked on fashion shows, photoshoots, and film sets. Maya focuses on teaching proper techniques, product knowledge, and sanitation practices.",
      email: "maya.patel@tutors.com",
      phone: "+1 (555) 678-9012",
      social: {
        instagram: "https://instagram.com/mayapatelbeauty",
        youtube: "https://youtube.com/mayapatel",
        website: "https://mayapatelbeauty.com"
      },
      qualifications: [
        "Cosmetology License",
        "Special Effects Makeup Certification",
        "Bridal Makeup Specialist",
        "Skincare Specialist Certification"
      ],
      availability: "Tue-Sat: 10 AM - 7 PM EST",
      languages: ["English", "Hindi", "Gujarati"],
      featured: false
    },
    {
      id: 12,
      name: "Thomas O'Brien",
      subject: "Pet Care & Veterinry Assistant",
      courses: ["Pet Care & Veterinary Assistant", "Zoology"],
      role: "Senior Instructor",
      faculty: "VETERINARY & ANIMAL CARE FACULTY",
      experience: "9 years",
      rating: 4.8,
      students: 800,
      image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      description: "Veterinary technician with experience in animal hospitals. Teaches animal handling, basic care, and medical terminology.",
      bio: "Thomas O'Brien has 9 years of experience as a veterinary technician in animal hospitals and clinics. He specializes in animal handling, basic care, and medical terminology. Thomas is passionate about animal welfare and training the next generation of veterinary professionals.",
      email: "thomas.obrien@tutors.com",
      phone: "+1 (555) 890-1234",
      social: {
        linkedin: "https://linkedin.com/in/thomasobrien",
        website: "https://thomasobrienvetcare.com"
      },
      qualifications: [
        "Veterinary Technician Certification",
        "Animal First Aid and CPR Certification",
        "Exotic Animal Care Specialist",
        "Animal Behavior Specialist"
      ],
      availability: "Mon-Fri: 8 AM - 4 PM EST",
      languages: ["English"],
      featured: false
    }
  ];

  // State for tutors data, filter, and modal
  const [tutors, setTutors] = useState(initialTutors);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFaculties, setShowFaculties] = useState(false);
  const [expandedFaculty, setExpandedFaculty] = useState(null);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [activeModal, setActiveModal] = useState(null); // 'profile' or 'contact'

  // Extract all unique subjects for filter buttons
  const allSubjects = ['All', ...new Set(initialTutors.map(tutor => tutor.subject))];

  // Filter tutors by subject
  const filterTutors = (subject) => {
    setFilter(subject);
    if (subject === 'All') {
      setTutors(initialTutors);
    } else {
      const filtered = initialTutors.filter(tutor => tutor.subject === subject);
      setTutors(filtered);
    }
    setShowFaculties(false);
  };

  // Filter tutors by faculty
  const filterByFaculty = (facultyTitle) => {
    setFilter(facultyTitle);
    const filtered = initialTutors.filter(tutor => tutor.faculty === facultyTitle);
    setTutors(filtered);
    setShowFaculties(false);
  };

  // Search tutors by name, subject, or faculty
  const searchTutors = (term) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      if (filter === 'All') {
        setTutors(initialTutors);
      } else {
        const isFaculty = faculties.some(f => f.title === filter);
        if (isFaculty) {
          filterByFaculty(filter);
        } else {
          filterTutors(filter);
        }
      }
      return;
    }
    
    const searchResults = initialTutors.filter(tutor => 
      tutor.name.toLowerCase().includes(term.toLowerCase()) || 
      tutor.subject.toLowerCase().includes(term.toLowerCase()) ||
      tutor.faculty.toLowerCase().includes(term.toLowerCase())
    );
    setTutors(searchResults);
  };

  // Toggle faculty view
  const toggleFacultyView = () => {
    setShowFaculties(!showFaculties);
    if (!showFaculties) {
      setFilter('All');
      setTutors(initialTutors);
    }
  };

  // Toggle expanded faculty
  const toggleFaculty = (index) => {
    if (expandedFaculty === index) {
      setExpandedFaculty(null);
    } else {
      setExpandedFaculty(index);
    }
  };

  // Open profile modal
  const openProfileModal = (tutor) => {
    setSelectedTutor(tutor);
    setActiveModal('profile');
  };

  // Open contact modal
  const openContactModal = (tutor) => {
    setSelectedTutor(tutor);
    setActiveModal('contact');
  };

  // Close modal
  const closeModal = () => {
    setSelectedTutor(null);
    setActiveModal(null);
  };

  return (
    <div className="tutors-page">
      {/* Header Section */}
      <header className="tutors-header">
        <h1>Meet Our Expert Tutors</h1>
        <p className="subtitle">Learn from experienced educators across {faculties.length} specialized faculties</p>
      </header>

      {/* Search and Filter Section */}
      <div className="controls-container">

        
        <div className="view-toggle">
          <button 
            className={`view-btn ${!showFaculties ? 'active' : ''}`}
            onClick={() => setShowFaculties(false)}
          >
            View Tutors
          </button>
          <button 
            className={`view-btn ${showFaculties ? 'active' : ''}`}
            onClick={() => setShowFaculties(true)}
          >
            View Faculties
          </button>
        </div>

        {!showFaculties ? (
          <div className="filter-buttons">
            {allSubjects.slice(0, 8).map((subject, index) => (
              <button
                key={index}
                className={`filter-btn ${filter === subject ? 'active' : ''}`}
                onClick={() => {
                  setSearchTerm('');
                  filterTutors(subject);
                }}
              >
                {subject}
              </button>
            ))}
            {allSubjects.length > 8 && (
              <button
                className="filter-btn more-btn"
                onClick={() => alert(`More subjects available: ${allSubjects.slice(8).join(', ')}`)}
              >
                More +
              </button>
            )}
          </div>
        ) : (
          <div className="faculty-filter">
            <h3>Browse by Faculty</h3>
            <div className="faculty-buttons">
              {faculties.map((faculty, index) => (
                <button
                  key={index}
                  className={`faculty-btn ${filter === faculty.title ? 'active' : ''}`}
                  onClick={() => {
                    setSearchTerm('');
                    filterByFaculty(faculty.title);
                  }}
                >
                  {faculty.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      {showFaculties ? (
        /* Faculties View */
        <div className="faculties-container">
          <h2 className="section-title">Our Faculties & Courses</h2>
          <p className="section-subtitle">Click on any faculty to see available courses</p>
          
          <div className="faculties-grid">
            {faculties.map((faculty, index) => (
              <div 
                className={`faculty-card ${expandedFaculty === index ? 'expanded' : ''}`} 
                key={index}
                onClick={() => toggleFaculty(index)}
              >
                <div className="faculty-header1">
                  <h3>{faculty.title}</h3>
                  <span className="expand-icon">
                    {expandedFaculty === index ? '−' : '+'}
                  </span>
                </div>
                
                <div className="courses-count">
                  {faculty.courses.length} {faculty.courses.length === 1 ? 'Course' : 'Courses'} Available
                </div>
                
                {expandedFaculty === index && (
                  <div className="courses-list">
                    <h4>Available Courses:</h4>
                    <ul>
                      {faculty.courses.map((course, courseIndex) => (
                        <li key={courseIndex}>{course}</li>
                      ))}
                    </ul>
                    <button 
                      className="find-tutor-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        filterByFaculty(faculty.title);
                        setShowFaculties(false);
                      }}
                    >
                      Find Tutors in This Faculty
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Tutors Grid View */
        <>
          <div className="results-info">
            <h2>Available Tutors</h2>
            <p>Showing {tutors.length} of {initialTutors.length} tutors</p>
          </div>
          
          <div className="tutors-grid">
            {tutors.length > 0 ? (
              tutors.map(tutor => (
                <div className="tutor-card" key={tutor.id}>
                  <div className="tutor-image">
                    <img src={tutor.image} alt={tutor.name} />
                    <div className="tutor-faculty">{tutor.faculty}</div>
                    {tutor.featured && <div className="featured-badge">⭐ Featured</div>}
                  </div>
                  <div className="tutor-info">
                    <h3>{tutor.name}</h3>
                    <div className="tutor-subject">{tutor.subject}</div>
                    <p className="tutor-description">{tutor.description}</p>
                    
                    <div className="tutor-stats">
                      <div className="stat">
                        <span className="stat-label">Experience:</span>
                        <span className="stat-value">{tutor.experience}</span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Rating:</span>
                        <span className="stat-value">
                          {tutor.rating} ⭐
                        </span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Students:</span>
                        <span className="stat-value">{tutor.students}+</span>
                      </div>
                    </div>
                    
                    <div className="tutor-actions">
                      <button 
                        className="view-profile-btn"
                        onClick={() => openProfileModal(tutor)}
                      >
                        View Profile
                      </button>
                      <button 
                        className="contact-btn"
                        onClick={() => openContactModal(tutor)}
                      >
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <h3>No tutors found</h3>
                <p>Try a different search term or filter</p>
                <button 
                  className="reset-btn"
                  onClick={() => {
                    setSearchTerm('');
                    setFilter('All');
                    setTutors(initialTutors);
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Profile Modal */}
      {activeModal === 'profile' && selectedTutor && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content profile-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>×</button>
            
            <div className="profile-header">
              <div className="profile-image">
                <img src={selectedTutor.image} alt={selectedTutor.name} />
              </div>
              <div className="profile-header-info">
                <h2>{selectedTutor.name}</h2>
                <div className="profile-subject">{selectedTutor.subject}</div>
                <div className="profile-faculty">{selectedTutor.faculty}</div>
                <div className="profile-rating">
                  <span className="rating-value">{selectedTutor.rating} ⭐</span>
                  <span className="rating-text">({selectedTutor.students}+ students)</span>
                </div>
              </div>
            </div>
            
            <div className="profile-details">
              <div className="profile-section">
                <h3>About</h3>
                <p className="profile-bio">{selectedTutor.bio}</p>
              </div>
              
              <div className="profile-section">
                <h3>Qualifications</h3>
                <ul className="qualifications-list">
                  {selectedTutor.qualifications.map((qual, index) => (
                    <li key={index}>{qual}</li>
                  ))}
                </ul>
              </div>
              
              <div className="profile-grid">
                <div className="profile-info-item">
                  <h4>Experience</h4>
                  <p>{selectedTutor.experience}</p>
                </div>
                <div className="profile-info-item">
                  <h4>Availability</h4>
                  <p>{selectedTutor.availability}</p>
                </div>
                <div className="profile-info-item">
                  <h4>Languages</h4>
                  <p>{selectedTutor.languages.join(', ')}</p>
                </div>
              </div>
              
              <div className="profile-section">
                <h3>Social Media & Profiles</h3>
                <div className="social-links">
                  {selectedTutor.social.linkedin && (
                    <a href={selectedTutor.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                      LinkedIn
                    </a>
                  )}
                  {selectedTutor.social.twitter && (
                    <a href={selectedTutor.social.twitter} target="_blank" rel="noopener noreferrer" className="social-link twitter">
                      Twitter
                    </a>
                  )}
                  {selectedTutor.social.instagram && (
                    <a href={selectedTutor.social.instagram} target="_blank" rel="noopener noreferrer" className="social-link instagram">
                      Instagram
                    </a>
                  )}
                  {selectedTutor.social.github && (
                    <a href={selectedTutor.social.github} target="_blank" rel="noopener noreferrer" className="social-link github">
                      GitHub
                    </a>
                  )}
                  {selectedTutor.social.youtube && (
                    <a href={selectedTutor.social.youtube} target="_blank" rel="noopener noreferrer" className="social-link youtube">
                      YouTube
                    </a>
                  )}
                  {selectedTutor.social.website && (
                    <a href={selectedTutor.social.website} target="_blank" rel="noopener noreferrer" className="social-link website">
                      Website
                    </a>
                  )}
                </div>
              </div>
            </div>
            
            <div className="profile-actions">
              <button className="contact-profile-btn" onClick={() => {
                closeModal();
                openContactModal(selectedTutor);
              }}>
                Contact This Tutor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {activeModal === 'contact' && selectedTutor && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>×</button>
            
            <div className="contact-header">
              <h2>Contact {selectedTutor.name}</h2>
              <p className="contact-subtitle">Get in touch with {selectedTutor.name}, {selectedTutor.subject} expert</p>
            </div>
            
            <div className="contact-info">
              <div className="contact-info-item">
                <h3>📧 Email</h3>
                <a href={`mailto:${selectedTutor.email}`} className="contact-link">
                  {selectedTutor.email}
                </a>
                <button 
                  className="copy-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(selectedTutor.email);
                    alert('Email copied to clipboard!');
                  }}
                >
                  Copy
                </button>
              </div>
              
              <div className="contact-info-item">
                <h3>📞 Phone</h3>
                <a href={`tel:${selectedTutor.phone}`} className="contact-link">
                  {selectedTutor.phone}
                </a>
                <button 
                  className="copy-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(selectedTutor.phone);
                    alert('Phone number copied to clipboard!');
                  }}
                >
                  Copy
                </button>
              </div>
              
              <div className="contact-info-item">
                <h3>🕒 Availability</h3>
                <p>{selectedTutor.availability}</p>
              </div>
              
              {selectedTutor.social.website && (
                <div className="contact-info-item">
                  <h3>🌐 Website</h3>
                  <a href={selectedTutor.social.website} target="_blank" rel="noopener noreferrer" className="contact-link">
                    Visit Website
                  </a>
                </div>
              )}
            </div>
            
            <div className="contact-form-section">
              <h3>Send a Direct Message</h3>
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" placeholder="Enter your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input type="email" id="email" placeholder="Enter your email" />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    defaultValue={`Inquiry about ${selectedTutor.subject} lessons`}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    rows="5" 
                    placeholder={`Hi ${selectedTutor.name}, I'm interested in learning more about ${selectedTutor.subject}...`}
                  ></textarea>
                </div>
                <button type="submit" className="submit-contact-btn">
                  Send Message
                </button>
              </form>
              <p className="form-note">
                Note: This message will be sent to {selectedTutor.name}'s email inbox.
              </p>
            </div>
            
            <div className="quick-actions">
              <button className="quick-action-btn" onClick={() => {
                navigator.clipboard.writeText(selectedTutor.email);
                alert('Email copied to clipboard!');
              }}>
                📧 Copy Email
              </button>
              <button className="quick-action-btn" onClick={() => {
                window.open(`mailto:${selectedTutor.email}`, '_blank');
              }}>
                📩 Open Email Client
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Section */}
      <footer className="tutors-footer">
        <div className="footer-content">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students across {faculties.length} specialized faculties</p>
          <div className="footer-buttons">
            <button className="cta-button" onClick={() => setShowFaculties(false)}>Browse All Tutors</button>
            <button className="secondary-button" onClick={() => setShowFaculties(true)}>Explore Faculties</button>
          </div>
        </div>
        
        <div className="page-info">
          <p>Need help choosing? Contact our academic advisors</p>  
        </div>
      </footer>
    </div>
  );
};

export default TutorsPage;