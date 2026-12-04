
import { useState } from "react";
import Auth from "./components/Auth";

const skills = [
  {
    id: 1,
    title: "Web Development",
    category: "Programming",
    level: "Intermediate",
    icon: "💻",
    description: "Learn HTML, CSS, JavaScript and React development.",
    color: "bg-violet-100",
  },
  {
    id: 2,
    title: "Graphic Design",
    category: "Design",
    level: "Beginner",
    icon: "🎨",
    description: "Explore creative designs using modern tools.",
    color: "bg-pink-100",
  },
  {
    id: 3,
    title: "English Speaking",
    category: "Communication",
    level: "Beginner",
    icon: "🗣️",
    description: "Improve your English speaking and confidence.",
    color: "bg-teal-100",
  },
  {
    id: 4,
    title: "Video Editing",
    category: "Creative",
    level: "Intermediate",
    icon: "🎬",
    description: "Learn video editing and storytelling skills.",
    color: "bg-orange-100",
  },
  {
    id: 5,
    title: "Python Programming",
    category: "Programming",
    level: "Beginner",
    icon: "🐍",
    description: "Start your programming journey with Python.",
    color: "bg-blue-100",
  },
  {
    id: 6,
    title: "Public Speaking",
    category: "Communication",
    level: "Intermediate",
    icon: "🎤",
    description: "Build confidence and presentation skills.",
    color: "bg-yellow-100",
  },
  {
    id: 7,
    title: "UI/UX Design",
    category: "Design",
    level: "Advanced",
    icon: "✨",
    description: "Create beautiful and user-friendly interfaces.",
    color: "bg-purple-100",
  },
  {
    id: 8,
    title: "Photography",
    category: "Creative",
    level: "Beginner",
    icon: "📸",
    description: "Learn photography, composition and editing.",
    color: "bg-rose-100",
  },
  {
    id: 9,
    title: "Data Science",
    category: "Programming",
    level: "Intermediate",
    icon: "📊",
    description: "Learn data analysis, Python and visualization.",
    color: "bg-cyan-100",
  },
  {
    id: 10,
    title: "Machine Learning",
    category: "Technology",
    level: "Advanced",
    icon: "🤖",
    description: "Learn artificial intelligence and machine learning.",
    color: "bg-indigo-100",
  },
  {
    id: 11,
    title: "Digital Marketing",
    category: "Business",
    level: "Beginner",
    icon: "📱",
    description: "Learn digital marketing and social media promotion.",
    color: "bg-amber-100",
  },
  {
    id: 12,
    title: "Database Management",
    category: "Programming",
    level: "Intermediate",
    icon: "🗄️",
    description: "Learn SQL and database management.",
    color: "bg-emerald-100",
  },
  {
    id: 13,
    title: "Communication Skills",
    category: "Communication",
    level: "Beginner",
    icon: "💬",
    description: "Improve listening and communication skills.",
    color: "bg-lime-100",
  },
  {
    id: 14,
    title: "Git & GitHub",
    category: "Technology",
    level: "Beginner",
    icon: "🐙",
    description: "Learn version control and manage coding projects.",
    color: "bg-gray-100",
  },
];

// Course videos
const courses = {
  1: [
    {
      title: "HTML Full Course",
      videoId: "kUMe1FH4CHE",
    },
    {
      title: "CSS Full Course",
      videoId: "OXGznpKZ_sA",
    },
    {
      title: "JavaScript Full Course",
      videoId: "PkZNo7MFNFg",
    },
    {
      title: "React Full Course",
      videoId: "bMknfKXIFA8",
    },
  ],

  2: [
    {
      title: "Graphic Design Basics",
      videoId: "YqQx75OPRa0",
    },
    {
      title: "Canva Tutorial",
      videoId: "zJSY8tbf_ys",
    },
  ],

  3: [
    {
      title: "English Speaking Practice",
      videoId: "juKd26qkNAw",
    },
    {
      title: "Improve English Vocabulary",
      videoId: "h2p9wW8v9xA",
    },
  ],

  4: [
    {
      title: "Video Editing Tutorial",
      videoId: "tLxK3V8n7JQ",
    },
    {
      title: "Video Editing for Beginners",
      videoId: "zJSY8tbf_ys",
    },
  ],

  5: [
    {
      title: "Python for Beginners",
      videoId: "rfscVS0vtbw",
    },
    {
      title: "Python Projects",
      videoId: "8ext9G7xspg",
    },
    {
      title: "Python Programming Tutorial",
      videoId: "Ej_02ICOIgs",
    },
  ],

  6: [
    {
      title: "Public Speaking Tips",
      videoId: "i5mYphUoOCs",
    },
    {
      title: "Presentation Skills",
      videoId: "HAnw168huqA",
    },
  ],

  7: [
    {
      title: "UI/UX Design Basics",
      videoId: "c9Wg6Cb_YlU",
    },
    {
      title: "Figma Tutorial",
      videoId: "FTFaQWZBqQ8",
    },
  ],

  8: [
    {
      title: "Photography for Beginners",
      videoId: "V7z7BAZdt2M",
    },
    {
      title: "Camera Settings Tutorial",
      videoId: "LxO-6rlihSg",
    },
  ],

  9: [
    {
      title: "Data Science Full Course",
      videoId: "ua-CiDNNj30",
    },
    {
      title: "Python Pandas Tutorial",
      videoId: "vmEHCJofslg",
    },
  ],

  10: [
    {
      title: "Machine Learning for Beginners",
      videoId: "NWONeJKn6kc",
    },
    {
      title: "Machine Learning Explained",
      videoId: "ukzFI9rgwfU",
    },
  ],

  11: [
    {
      title: "Digital Marketing Full Course",
      videoId: "nU-IIXBWlS4",
    },
    {
      title: "SEO for Beginners",
      videoId: "xsVTqzratPs",
    },
  ],

  12: [
    {
      title: "SQL Full Course",
      videoId: "HXV3zeQKqGY",
    },
    {
      title: "SQL Tutorial for Beginners",
      videoId: "7S_tz1z_5bA",
    },
  ],

  13: [
    {
      title: "Communication Skills",
      videoId: "HAnw168huqA",
    },
    {
      title: "Improve Communication Skills",
      videoId: "eIho2S0ZahI",
    },
  ],

  14: [
    {
      title: "Git and GitHub for Beginners",
      videoId: "RGOj5yH7evk",
    },
    {
      title: "Git Tutorial",
      videoId: "8JJ101D3knE",
    },
  ],
};

function App() {
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Selected course and video
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Login
  const handleLogin = (receivedToken) => {
    localStorage.setItem("token", receivedToken);
    setToken(receivedToken);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setSelectedSkill(null);
    setSelectedVideo(null);
  };

  // Open course page
  const openCourse = (skill) => {
    setSelectedSkill(skill);

    const skillVideos = courses[skill.id] || [];

    setSelectedVideo(skillVideos[0] || null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Close course page
  const closeCourse = () => {
    setSelectedSkill(null);
    setSelectedVideo(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Search skills
  const filteredSkills = skills.filter((skill) =>
    `${skill.title} ${skill.category} ${skill.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Authentication
  if (!token) {
    return <Auth onLogin={handleLogin} />;
  }

  // Course learning page
  if (selectedSkill) {
    const skillVideos = courses[selectedSkill.id] || [];

    return (
      <div className="min-h-screen bg-[#F5F6FC] text-[#10172A]">

        {/* COURSE NAVBAR */}
        <nav className="bg-white shadow-sm px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">

            <h2 className="text-2xl font-extrabold">
              Campus{" "}
              <span className="text-[#6D5DFB]">SkillSwap</span>
            </h2>

            <button
              onClick={handleLogout}
              className="bg-[#10172A] text-white px-5 py-2.5 rounded-xl hover:bg-[#6D5DFB] transition"
            >
              Logout
            </button>

          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">

          {/* BACK BUTTON */}
          <button
            onClick={closeCourse}
            className="bg-[#6D5DFB] text-white px-5 py-3 rounded-xl hover:bg-[#5545e8] transition mb-8"
          >
            ← Back to Courses
          </button>

          {/* COURSE TITLE */}
          <div className="mb-8">

            <div className="flex items-center gap-4">

              <div className="text-5xl">
                {selectedSkill.icon}
              </div>

              <div>
                <p className="text-[#6D5DFB] font-semibold text-sm">
                  {selectedSkill.category}
                </p>

                <h1 className="text-3xl md:text-4xl font-extrabold">
                  {selectedSkill.title}
                </h1>
              </div>

            </div>

            <p className="text-gray-500 mt-4">
              {selectedSkill.description}
            </p>

          </div>

          {/* VIDEO AND LESSONS */}
          {skillVideos.length > 0 ? (

            <div className="grid lg:grid-cols-3 gap-8">

              {/* VIDEO PLAYER */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-5 shadow-sm">

                <h2 className="text-xl font-bold mb-5">
                  {selectedVideo?.title}
                </h2>

                <div className="aspect-video bg-black rounded-2xl overflow-hidden">

                  {selectedVideo && (
                    <iframe
                      key={selectedVideo.videoId}
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${selectedVideo.videoId}`}
                      title={selectedVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  )}

                </div>

                <p className="text-gray-500 mt-5 text-sm">
                  Select a lesson from the course list to continue learning.
                </p>

              </div>

              {/* LESSON LIST */}
              <div className="bg-white rounded-3xl p-6 shadow-sm">

                <h2 className="text-xl font-bold mb-5">
                  Course Lessons
                </h2>

                <div className="space-y-3">

                  {skillVideos.map((video, index) => (

                    <button
                      key={video.videoId}
                      onClick={() => setSelectedVideo(video)}
                      className={`w-full text-left p-4 rounded-xl transition ${
                        selectedVideo?.videoId === video.videoId
                          ? "bg-violet-100 text-violet-700 border border-violet-300"
                          : "bg-gray-50 hover:bg-gray-100"
                      }`}
                    >

                      <div className="flex items-center gap-3">

                        <span className="text-lg">
                          {selectedVideo?.videoId === video.videoId
                            ? "▶️"
                            : "📺"}
                        </span>

                        <div>
                          <p className="font-semibold text-sm">
                            Lesson {index + 1}
                          </p>

                          <p className="text-sm mt-1">
                            {video.title}
                          </p>
                        </div>

                      </div>

                    </button>

                  ))}

                </div>

              </div>

            </div>

          ) : (

            // No lessons available yet
            <div className="bg-white rounded-3xl p-10 text-center shadow-sm">

              <div className="text-6xl mb-5">
                📚
              </div>

              <h2 className="text-2xl font-bold">
                Lessons Coming Soon!
              </h2>

              <p className="text-gray-500 mt-3 max-w-lg mx-auto">
                We are preparing learning videos for this skill.
                Please check back later.
              </p>

              <button
                onClick={closeCourse}
                className="bg-[#6D5DFB] text-white px-6 py-3 rounded-xl mt-7 hover:bg-[#5545e8] transition"
              >
                Explore Other Skills
              </button>

            </div>

          )}

        </main>

      </div>
    );
  }

  // Main landing page
  return (
    <div className="min-h-screen bg-[#F5F6FC] text-[#10172A]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-sm">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <a href="#home" className="text-2xl font-extrabold">
            Campus <span className="text-[#6D5DFB]">SkillSwap</span>
          </a>

          <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <a href="#home" className="hover:text-[#6D5DFB]">Home</a>
            <a href="#skills" className="hover:text-[#6D5DFB]">Explore Skills</a>
            <a href="#how-it-works" className="hover:text-[#6D5DFB]">How It Works</a>
            <a href="#about" className="hover:text-[#6D5DFB]">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="bg-[#10172A] text-white px-5 py-2.5 rounded-xl hover:bg-[#6D5DFB] transition"
            >
              Logout
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t px-6 py-5 flex flex-col gap-5">

            <a onClick={() => setMenuOpen(false)} href="#home">
              Home
            </a>

            <a onClick={() => setMenuOpen(false)} href="#skills">
              Explore Skills
            </a>

            <a onClick={() => setMenuOpen(false)} href="#how-it-works">
              How It Works
            </a>

            <a onClick={() => setMenuOpen(false)} href="#about">
              About
            </a>

            <button
              onClick={handleLogout}
              className="bg-[#6D5DFB] text-white px-5 py-3 rounded-xl"
            >
              Logout
            </button>

          </div>
        )}

      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#10172A] via-[#242052] to-[#6D5DFB] text-white"
      >

        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-14 items-center">

          <div className="animate-fade-up">

            <span className="inline-block bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm mb-7">
              ✨ Learn Together. Grow Together.
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Share Your Skills.
              <span className="block text-[#20C5B5]">
                Discover New Ones.
              </span>
            </h1>

            <p className="text-gray-200 text-lg mt-6 max-w-xl leading-relaxed">
              Connect with fellow students, exchange knowledge and learn
              valuable skills from your campus community.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#skills"
                className="gradient-btn text-white font-semibold px-7 py-4 rounded-xl"
              >
                Explore Skills →
              </a>

              <a
                href="#how-it-works"
                className="border border-white/40 px-7 py-4 rounded-xl hover:bg-white/10 transition"
              >
                How It Works
              </a>

            </div>

            <div className="flex gap-10 mt-12">

              <div>
                <h3 className="text-3xl font-bold">100%</h3>
                <p className="text-gray-300 text-sm">Peer Learning</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">2-Way</h3>
                <p className="text-gray-300 text-sm">Skill Exchange</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">Free</h3>
                <p className="text-gray-300 text-sm">Knowledge Sharing</p>
              </div>

            </div>

          </div>

          <div className="relative flex justify-center items-center animate-float">

            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">

              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-[#20C5B5] to-[#6D5DFB] flex items-center justify-center shadow-2xl">
                <span className="text-8xl md:text-9xl">🤝</span>
              </div>

            </div>

            <div className="absolute top-8 right-4 bg-white text-[#10172A] rounded-2xl px-5 py-3 shadow-xl">
              <span className="text-2xl">💡</span>
              <p className="font-bold text-sm">Share Knowledge</p>
            </div>

            <div className="absolute bottom-8 left-0 bg-white text-[#10172A] rounded-2xl px-5 py-3 shadow-xl">
              <span className="text-2xl">🚀</span>
              <p className="font-bold text-sm">Grow Together</p>
            </div>

          </div>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center max-w-2xl mx-auto mb-12">

          <span className="text-[#6D5DFB] font-bold uppercase tracking-wider text-sm">
            Discover Opportunities
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold mt-3">
            Explore Student Skills
          </h2>

          <p className="text-gray-500 mt-4">
            Discover what other students can teach you and find opportunities
            to share your own knowledge.
          </p>

        </div>

        {/* SEARCH */}
        <div className="max-w-xl mx-auto mb-12">

          <div className="flex items-center bg-white rounded-2xl shadow-md border border-gray-100 px-5 py-2">

            <span className="text-xl">🔍</span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills, categories..."
              className="w-full px-4 py-3 outline-none bg-transparent"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-gray-400 hover:text-gray-800"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}

          </div>

        </div>

        {/* SKILL CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {filteredSkills.map((skill) => (

            <button
              type="button"
              key={skill.id}
              onClick={() => openCourse(skill)}
              className="skill-card w-full text-left bg-white rounded-3xl p-6 border border-gray-100 shadow-sm cursor-pointer hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >

              <div className={`${skill.color} w-14 h-14 rounded-2xl flex items-center justify-center text-3xl`}>
                {skill.icon}
              </div>

              <p className="text-xs text-[#6D5DFB] font-bold uppercase mt-6">
                {skill.category}
              </p>

              <h3 className="text-xl font-bold mt-2">
                {skill.title}
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                {skill.description}
              </p>

              <div className="flex justify-between items-center mt-6">

                <span className="text-xs bg-gray-100 px-3 py-2 rounded-full text-gray-600">
                  {skill.level}
                </span>

                <span className="text-[#6D5DFB] text-sm font-semibold">
                  Start Learning →
                </span>

              </div>

            </button>

          ))}

        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12">

            <p className="text-4xl">🔎</p>

            <h3 className="text-xl font-bold mt-4">
              No skills found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with another keyword.
            </p>

          </div>
        )}

      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <span className="text-[#6D5DFB] font-bold uppercase text-sm">
              Simple Process
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold mt-3">
              How SkillSwap Works
            </h2>

            <p className="text-gray-500 mt-4">
              Start exchanging skills in four simple steps.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                icon: "👤",
                number: "01",
                title: "Create Profile",
                description: "Register and introduce yourself to your campus community.",
              },
              {
                icon: "📚",
                number: "02",
                title: "List Your Skills",
                description: "Add the skills you can teach and the skills you want to learn.",
              },
              {
                icon: "🤝",
                number: "03",
                title: "Connect",
                description: "Find students and send learning requests to them.",
              },
              {
                icon: "🌱",
                number: "04",
                title: "Learn & Grow",
                description: "Exchange knowledge and improve your abilities together.",
              },
            ].map((step) => (

              <div
                key={step.number}
                className="text-center p-7 rounded-3xl bg-[#F5F6FC] hover:shadow-lg transition"
              >

                <div className="text-5xl">{step.icon}</div>

                <p className="text-[#6D5DFB] font-bold mt-5">
                  {step.number}
                </p>

                <h3 className="text-xl font-bold mt-2">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>

            <span className="text-[#6D5DFB] font-bold uppercase text-sm">
              About Our Platform
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">
              Your Campus Is Full of
              <span className="text-[#6D5DFB]"> Hidden Talent.</span>
            </h2>

            <p className="text-gray-500 mt-6 leading-relaxed">
              Every student has something valuable to share. Some are good
              at coding, others at designing, communication or creativity.
              Campus SkillSwap brings students together so they can learn
              from each other without expensive courses.
            </p>

            <div className="mt-8 space-y-5">

              {[
                "Learn directly from fellow students.",
                "Share your knowledge and build confidence.",
                "Discover new skills and opportunities.",
                "Create a supportive learning community.",
              ].map((item) => (

                <div key={item} className="flex items-center gap-3">

                  <span className="bg-teal-100 text-teal-700 rounded-full w-7 h-7 flex items-center justify-center">
                    ✓
                  </span>

                  <p className="text-gray-700">{item}</p>

                </div>

              ))}

            </div>

          </div>

          <div className="bg-gradient-to-br from-[#6D5DFB] to-[#20C5B5] rounded-[2rem] p-10 text-white shadow-xl">

            <div className="text-7xl mb-8">🌍</div>

            <h3 className="text-3xl font-extrabold">
              Knowledge Grows When It Is Shared.
            </h3>

            <p className="mt-5 text-white/80 leading-relaxed">
              Build connections, exchange experiences and become part of
              a community where everyone has something to teach and learn.
            </p>

            <a
              href="#skills"
              className="inline-block mt-8 bg-white text-[#6D5DFB] px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition"
            >
              Discover Skills →
            </a>

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-[#6D5DFB] font-bold uppercase text-sm">
              Community
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold mt-3">
              Learning Together
            </h2>

            <p className="text-gray-500 mt-4">
              A community built on sharing and collaboration.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-7">

            {[
              {
                quote: "Sharing what I know helps me become more confident while helping others.",
                name: "Student Community",
                role: "Knowledge Sharing",
                icon: "👩‍💻",
              },
              {
                quote: "Learning from fellow students makes new skills easier to understand.",
                name: "Student Community",
                role: "Peer Learning",
                icon: "👨‍🎓",
              },
              {
                quote: "Everyone has a skill worth sharing. We can all learn from each other.",
                name: "Student Community",
                role: "Skill Exchange",
                icon: "🤝",
              },
            ].map((item, index) => (

              <div key={index} className="bg-[#F5F6FC] rounded-3xl p-8">

                <div className="text-3xl text-[#6D5DFB]">“</div>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {item.quote}
                </p>

                <div className="flex items-center gap-4 mt-7">

                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <div>
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA SECTION */}
      <section className="px-6 py-20">

        <div className="max-w-6xl mx-auto rounded-[2rem] bg-gradient-to-r from-[#10172A] to-[#6D5DFB] text-white text-center px-7 py-16">

          <h2 className="text-3xl md:text-5xl font-extrabold">
            Ready to Share What You Know?
          </h2>

          <p className="text-gray-200 mt-5 max-w-2xl mx-auto">
            Start your skill-sharing journey and discover what you can
            learn from your campus community.
          </p>

          <a
            href="#skills"
            className="inline-block mt-8 bg-white text-[#6D5DFB] font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition"
          >
            Explore Skills Now →
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#10172A] text-white pt-14 pb-8">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-10 pb-10">

            <div>

              <h2 className="text-2xl font-extrabold">
                Campus <span className="text-[#20C5B5]">SkillSwap</span>
              </h2>

              <p className="text-gray-400 mt-4 leading-relaxed">
                A student-powered platform to share knowledge, exchange
                skills and grow together.
              </p>

            </div>

            <div>

              <h3 className="font-bold text-lg">Quick Links</h3>

              <div className="flex flex-col gap-3 mt-4 text-gray-400">
                <a href="#home" className="hover:text-white">Home</a>
                <a href="#skills" className="hover:text-white">Explore Skills</a>
                <a href="#how-it-works" className="hover:text-white">How It Works</a>
                <a href="#about" className="hover:text-white">About</a>
              </div>

            </div>

            <div>

              <h3 className="font-bold text-lg">Our Mission</h3>

              <p className="text-gray-400 mt-4 leading-relaxed">
                Making peer-to-peer learning simple, accessible and
                meaningful for every student.
              </p>

            </div>

          </div>

          <div className="border-t border-white/10 pt-7 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Campus SkillSwap. Learn Together. Grow Together.
          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;


