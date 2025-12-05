/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Samba Raju",
  title: "Hi all, I'm Samba",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / React Native and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/uc?export=download&id=1LdCxxbME0OkUWXvtOetJtzg0DmRskMgw", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/samba38",
  linkedin: "https://www.linkedin.com/in/samba-raju-puppala-a72374267/",
  gmail: "shivaramchary12@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Build responsive full-stack web applications using MERN"
    ),
    emoji("⚡ Create REST APIs with Node.js & Express"),
    emoji(
      "⚡ Manage databases using MongoDB"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
  { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
  { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
  { skillName: "React", fontAwesomeClassname: "fab fa-react" },
  { skillName: "Node.js", fontAwesomeClassname: "fab fa-node" },
  { skillName: "MongoDB", fontAwesomeClassname: "fas fa-database" },
  { skillName: "Git", fontAwesomeClassname: "fab fa-git" },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
    schoolName: "NxtWave CCBP 4.0 Academy",
    logo: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764248661/mFIkzYPq6RfSy0if-b9eU2cfQbCC1aER3bxSxZr9Z1_H48qDgvpmjXQLHif-TI3zviRZmOsv_Q_s900-c-k-c0x00ffffff-no-rj_tfsvha.jpg",
    subHeader: "Full Stack MERN Developer Program",
    duration: "2024 - 2025",
    desc: "Completed intensive training in full stack development with real-world projects.",
    descBullets: [
      "Built full-stack applications using React, Node.js, MongoDB",
      "Completed 10+ hands-on assignments"
    ]
  },
  {
    schoolName: "RG Kedia College, Osmania University",
    logo: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764250556/MSS-LOGO_dtgije.png", // Add Cloudinary logo if you want
    subHeader: "Bachelor of Science (MSCS) — Maths, Statistics & Computer Science",
    duration: "2020 - 2024",
    desc: "Completed B.Sc (MSCS) with strong fundamentals in programming, mathematics, and statistics.",
    descBullets: [
      "Studied Computer Science, Data Structures, and Database Management",
      "Participated in academic labs and mini projects"
    ]
  },
  {
    schoolName: "Narayana Junior College",
    logo: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764250680/narayana-junior-college-ecil-hyderabad-junior-colleges-1kjuim2bmp_bc7r27.jpg", // Optional
    subHeader: "Intermediate (MPC)",
    duration: "2017 - 2019",
    desc: "Completed Intermediate MPC with a strong foundation in Mathematics and Physical Sciences.",
    descBullets: []
  },
  {
    schoolName: "Vaishnavi olympiad school",
    logo: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764251054/images_wpkosb.png", // Optional
    subHeader: "SSC",
    duration: "2016 - 2017",
    desc: "Completed SSC with good academic performance.",
    descBullets: []
  }
    
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "80%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: false, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Software Engineer",
      company: "Facebook",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "June 2018 – Present",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      descBullets: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
      ]
    },
    {
      role: "Front-End Developer",
      company: "Quora",
      companylogo: require("./assets/images/quoraLogo.png"),
      date: "May 2017 – May 2018",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      role: "Software Engineer Intern",
      company: "Airbnb",
      companylogo: require("./assets/images/airbnbLogo.png"),
      date: "Jan 2015 – Sep 2015",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "Here are some real-world projects I built during my Full Stack MERN training",
  projects: [
    {
      image: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764253405/nxttrendsamba.ccbp.tech__ozbevm.png", // optional
      projectName: "Nxt Trendz (E-Commerce Clone)",
      projectDesc: "An Amazon/Flipkart style e-commerce platform with authentication, product listings, and JWT security.",
      projectDescBullets: [
    "Designed pages for Login, Products, and Product Details using React components and React Router.",
    "Implemented secure user authentication using JWT tokens, protecting user sessions and routes.",
    "Integrated REST API calls for fetching products, validating login, and managing data flow.",
    "Developed a clean and responsive UI with CSS and Bootstrap.",
    "Utilized local storage and protected routes for secure navigation."
  ],
      footerLink: [
        { name: "Live Demo", url: "https://nxttrendsamba.ccbp.tech" },
        { name: "GitHub", url: "https://github.com/samba38" }
      ]
    },
    {
  image: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764261104/bookdata.ccbp.tech__m901zj.png", 
  projectName: "Book Hub (Goodreads Clone)",
  projectDesc: "A modern, interactive platform for book lovers to explore, rate, and organize their reading lists.",
  projectDescBullets: [
    "Developed using React Router for smooth navigation between book lists and details.",
    "Integrated React Rating Stars, React Select, and fetch APIs to create a dynamic experience.",
    "Designed UI with Figma and Bootstrap for a clean, modern user interface.",
    "Implemented secure access and login using client-side authentication methods.",
    "Fetched books and rating data from APIs to generate dynamic book content."
  ],
  footerLink: [
    { name: "Live Demo", url: "https://bookdata.ccbp.tech" },
    { name: "GitHub", url: "https://github.com/samba38" }
  ]
},
    {
      image: "https://res.cloudinary.com/dqpacvvei/image/upload/v1764253169/todolistdata.ccbp.tech__razms2.png", // optional logo
      projectName: "Todos Application",
      projectDesc: "A complete task management application with CRUD operations and local storage support.",
      projectDescBullets: [
    "Streamlined task management using HTML, CSS, and Bootstrap for a clean and intuitive interface.",
    "Implemented full CRUD functionality using JavaScript with instant UI updates.",
    "Used event listeners and DOM manipulation to create a seamless user experience.",
    "Enabled secure and permanent task saving using localStorage.",
    "Designed responsive layout ensuring usability across devices."
  ],
      footerLink: [
        { name: "Live Demo", url: "https://todolistdata.ccbp.tech" },
        { name: "GitHub", url: "https://github.com/samba38" }
      ]
    },
    
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
    title: "Full Stack MERN Certification",
    subtitle: "Completed MERN Full Stack Program at NxtWave",
    image: 'https://res.cloudinary.com/dqpacvvei/image/upload/v1764833976/Screenshot_2025-12-04_130901_q2ujyr.png',
    footerLink: [
      { name: "Certificate", url: "https://certificates.ccbp.in/intensive/irc?id=666RMDFYCV" }
    ]
  }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "8328436419",
  email_address: "shivaramchary12@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
