import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { toast } from "react-toastify";
import {
  FaArrowRight,
  FaBars,
  FaBullhorn,
  FaBookOpen,
  FaCalendarAlt,
  FaCheckCircle,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaClock,
  FaGraduationCap,
  FaHome,
  FaMapMarkerAlt,
  FaPoll,
  FaSpinner,
  FaSignOutAlt,
  FaTimes,
  FaLock,
} from "react-icons/fa";
import { schoolData } from "../../data/schoolData";
import { studentData } from "../../data/studentData";
import PageFrame from "../../components/PageFrame/PageFrame";
import {
  createResultsPdfBlob,
  downloadResultsPdf,
} from "../../utils/resultsPdf";

import styles from "./StudentDashboardPage.module.css";

function getGreeting() {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 17
      ? "Good afternoon"
      : "Good evening";
}

const initialGreeting = getGreeting();
const isWeekend = [0, 6].includes(new Date().getDay());

function StudentDashboardPage() {
  const admissionNumber = sessionStorage.getItem("studentAdmissionNumber");

  if (!admissionNumber) {
    return <Navigate to="/portal/student" replace />;
  }

  return <StudentPortalDashboard admissionNumber={admissionNumber} />;
}

function StudentPortalDashboard({ admissionNumber }) {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [greeting, setGreeting] = useState(initialGreeting);
  const shouldReduceMotion = useReducedMotion();
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: FaHome },
    { id: "teachers", label: "My Teachers", icon: FaChalkboardTeacher },
    { id: "library", label: "E-Library", icon: FaBookOpen },
    { id: "results", label: "Results", icon: FaPoll },
    { id: "attendance", label: "Attendance", icon: FaClipboardCheck },
  ];
  const selectSection = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  useEffect(() => {
    const timer = window.setInterval(() => setGreeting(getGreeting()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <PageFrame className={styles.page}>
      <section
        className={`page-banner banner-portal-inner ${styles.studentBanner}`}
      >
        <div className={`container ${styles.studentBannerContent}`}>
          <div>
            <p className="eyebrow">
              {studentData.term} · {studentData.session}
            </p>
            <h1>
              {greeting}, {studentData.preferredName}!
            </h1>
            <p className={styles.bannerMessage}>
              {isWeekend
                ? "It’s the weekend, Amara! Take a well-earned break and enjoy time with family and friends."
                : "Ready for another great day of learning?"}
            </p>
          </div>
          <div className={styles.profileSummary}>
            <img src={studentData.photo} alt={`${studentData.fullName}`} />
            <div>
              <strong>{studentData.fullName}</strong>
              <span>
                {studentData.className} · {studentData.stream}
              </span>
              <span>Admission no. {admissionNumber}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`content-section ${styles.studentContent}`}>
        <div className={`container ${styles.portalLayout}`}>
          <aside className={styles.sidebar} aria-label="Student portal menu">
            <div className={styles.sidebarHeading}>
              <span>Student menu</span>
              <button
                type="button"
                className={styles.closeMenu}
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>
            <StudentNavigation
              menuItems={menuItems}
              activeSection={activeSection}
              onSelect={selectSection}
            />
          </aside>

          <main className={styles.portalMain}>
            <div className={styles.mobileMenuBar}>
              <span>
                {menuItems.find((item) => item.id === activeSection)?.label ||
                  "Dashboard"}
              </span>
              <button
                type="button"
                className={styles.menuToggle}
                aria-expanded={menuOpen}
                aria-controls="student-portal-sidebar"
                onClick={() => setMenuOpen((isOpen) => !isOpen)}
              >
                {menuOpen ? (
                  <FaTimes aria-hidden="true" />
                ) : (
                  <FaBars aria-hidden="true" />
                )}
                <span>{menuOpen ? "Close menu" : "Menu"}</span>
              </button>
            </div>
            <div
              id="student-portal-sidebar"
              className={styles.mobileSidebarTarget}
            >
              <AnimatePresence>
                {menuOpen ? (
                  <motion.div
                    className={styles.mobileSidebar}
                    initial={{
                      opacity: shouldReduceMotion ? 1 : 0,
                      y: shouldReduceMotion ? 0 : -8,
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: shouldReduceMotion ? 1 : 0,
                      y: shouldReduceMotion ? 0 : -8,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.2,
                      ease: "easeOut",
                    }}
                  >
                    <div className={styles.sidebarHeading}>
                      <span>Student menu</span>
                      <button
                        type="button"
                        className={styles.closeMenu}
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(false)}
                      >
                        <FaTimes aria-hidden="true" />
                      </button>
                    </div>
                    <StudentNavigation
                      menuItems={menuItems}
                      activeSection={activeSection}
                      onSelect={selectSection}
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSection}
                initial={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  y: shouldReduceMotion ? 0 : 12,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  y: shouldReduceMotion ? 0 : -8,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.24,
                  ease: "easeOut",
                }}
              >
                {activeSection === "dashboard" ? (
                  <div className={styles.studentWrap}>
                    {isWeekend ? (
                      <section
                        className={`${styles.dashboardSection} ${styles.weekendPanel}`}
                        aria-labelledby="weekend-title"
                      >
                        <div className={styles.headingIcon}>
                          <FaCalendarAlt aria-hidden="true" />
                        </div>
                        <div>
                          <p className="eyebrow">Enjoy your weekend</p>
                          <h2 id="weekend-title">Take time to recharge</h2>
                          <p className={styles.weekendCopy}>
                            School can wait until Monday. Relax, spend time with
                            the people you care about, and come back ready for a
                            new week of learning. If you feel like studying, your
                            E-Library is always there to explore.
                          </p>
                        </div>
                      </section>
                    ) : (
                      <>
                    <div className={styles.studentTopline}>
                      <div>
                        <p className="eyebrow">Your school snapshot</p>
                        <h2>Keep up your great work</h2>
                      </div>
                    </div>

                    <div className={`stats-grid ${styles.studentStats}`}>
                      {studentData.stats.map((stat) => (
                        <article
                          key={stat.label}
                          className={`stat-card ${styles.studentStat}`}
                        >
                          <span>{stat.label}</span>
                          <strong>{stat.value}</strong>
                          <small>{stat.detail}</small>
                        </article>
                      ))}
                    </div>

                    <div className={styles.studentColumns}>
                      <section
                        className={styles.dashboardSection}
                        aria-labelledby="subjects-title"
                      >
                        <div className={styles.sectionHeading}>
                          <div className={styles.headingIcon}>
                            <FaGraduationCap aria-hidden="true" />
                          </div>
                          <div>
                            <p className="eyebrow">Academics</p>
                            <h2 id="subjects-title">Subject progress</h2>
                          </div>
                          <span className={styles.termPill}>
                            {studentData.term}
                          </span>
                        </div>
                        <div className={styles.subjectList}>
                          {studentData.subjects.map((subject) => (
                            <article
                              className={styles.subjectItem}
                              key={subject.name}
                            >
                              <div className={styles.subjectDetails}>
                                <strong>{subject.name}</strong>
                                <span>{subject.teacher}</span>
                              </div>
                              <div className={styles.subjectScore}>
                                <strong>{subject.score}</strong>
                                <div
                                  className={styles.progressTrack}
                                  role="progressbar"
                                  aria-label={`${subject.name} progress`}
                                  aria-valuenow={subject.progress}
                                  aria-valuemin="0"
                                  aria-valuemax="100"
                                >
                                  <span
                                    style={{ width: `${subject.progress}%` }}
                                  />
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                        <div className={styles.profileDetails}>
                          <span>
                            <FaCheckCircle aria-hidden="true" /> Class teacher:{" "}
                            {studentData.classTeacher}
                          </span>
                          <span>
                            <FaMapMarkerAlt aria-hidden="true" />{" "}
                            {studentData.house}
                          </span>
                        </div>
                      </section>

                      <section
                        className={styles.dashboardSection}
                        aria-labelledby="timetable-title"
                      >
                        <div className={styles.sectionHeading}>
                          <div className={styles.headingIcon}>
                            <FaClock aria-hidden="true" />
                          </div>
                          <div>
                            <p className="eyebrow">Today</p>
                            <h2 id="timetable-title">My timetable</h2>
                          </div>
                          <span className={styles.todayLabel}>Thursday</span>
                        </div>
                        <div className={styles.timetable}>
                          {studentData.timetable.map((lesson, index) => (
                            <article
                              className={styles.lesson}
                              key={`${lesson.time}-${lesson.subject}`}
                            >
                              <span className={styles.lessonTime}>
                                {lesson.time}
                              </span>
                              <span
                                className={styles.lessonDot}
                                aria-hidden="true"
                              />
                              <div>
                                <strong>{lesson.subject}</strong>
                                <span>{lesson.room}</span>
                              </div>
                              {index === 0 ? (
                                <span className={styles.nowLabel}>Next</span>
                              ) : null}
                            </article>
                          ))}
                        </div>
                      </section>

                      <section
                        className={styles.dashboardSection}
                        aria-labelledby="notices-title"
                      >
                        <div className={styles.sectionHeading}>
                          <div className={styles.headingIcon}>
                            <FaBullhorn aria-hidden="true" />
                          </div>
                          <div>
                            <p className="eyebrow">Stay informed</p>
                            <h2 id="notices-title">Class notices</h2>
                          </div>
                        </div>
                        <div className={styles.noticeList}>
                          {studentData.notices.map((notice) => (
                            <article
                              className={styles.notice}
                              key={notice.title}
                            >
                              <div>
                                <span className={styles.noticeTag}>
                                  {notice.tag}
                                </span>
                                <h3>{notice.title}</h3>
                                <p>{notice.detail}</p>
                              </div>
                              <FaArrowRight aria-hidden="true" />
                            </article>
                          ))}
                        </div>
                      </section>

                      <section
                        className={styles.dashboardSection}
                        aria-labelledby="events-title"
                      >
                        <div className={styles.sectionHeading}>
                          <div className={styles.headingIcon}>
                            <FaCalendarAlt aria-hidden="true" />
                          </div>
                          <div>
                            <p className="eyebrow">Mark your calendar</p>
                            <h2 id="events-title">Upcoming events</h2>
                          </div>
                        </div>
                        <div className={styles.eventList}>
                          {studentData.events.map((event) => (
                            <article className={styles.event} key={event.title}>
                              <div className={styles.eventDate}>
                                <strong>{event.date}</strong>
                                <span>{event.month}</span>
                              </div>
                              <div>
                                <h3>{event.title}</h3>
                                <p>{event.time}</p>
                              </div>
                            </article>
                          ))}
                        </div>
                      </section>
                    </div>
                      </>
                    )}
                    <p className={styles.demoCaption}>
                      Student portal preview · {schoolData.name} ·{" "}
                      {studentData.session} academic session
                    </p>
                  </div>
                ) : activeSection === "results" ? (
                  <StudentResults />
                ) : activeSection === "teachers" ? (
                  <StudentTeachers />
                ) : activeSection === "library" ? (
                  <StudentLibrary />
                ) : (
                  <StudentAttendance />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </section>
    </PageFrame>
  );
}

function StudentNavigation({ menuItems, activeSection, onSelect }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.nav
      className={styles.sideNavigation}
      aria-label="Student portal"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: shouldReduceMotion ? 0 : 0.12,
            staggerChildren: shouldReduceMotion ? 0 : 0.055,
          },
        },
      }}
    >
      {menuItems.map(({ id, label, icon: Icon }) => (
        <motion.button
          type="button"
          key={id}
          className={`${styles.sideLink} ${activeSection === id ? styles.activeSideLink : ""}`}
          aria-current={activeSection === id ? "page" : undefined}
          onClick={() => onSelect(id)}
          variants={{
            hidden: {
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 7,
            },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.2,
            ease: "easeOut",
          }}
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </motion.button>
      ))}
      <motion.div
        variants={{
          hidden: {
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 7,
          },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
      >
        <Link
          to="/portal/student"
          className={styles.sideLink}
          onClick={() => sessionStorage.removeItem("studentAdmissionNumber")}
        >
          <FaSignOutAlt aria-hidden="true" />
          <span>Logout</span>
        </Link>
      </motion.div>
    </motion.nav>
  );
}

function StudentResults() {
  const [activeTerm, setActiveTerm] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const [pdfDocument, setPdfDocument] = useState(null);
  const downloadInProgress = useRef(false);
  const result = studentData.lastSessionResults[activeTerm];
  const pdfReady = pdfDocument?.term === result.term;

  useEffect(() => {
    let active = true;

    createResultsPdfBlob({
      title: "Last Session Results",
      studentName: studentData.fullName,
      admissionNumber: studentData.admissionNumber,
      className: studentData.className,
      stream: studentData.stream,
      classTeacher: studentData.classTeacher,
      session: "2025/2026",
      terms: [result],
    })
      .then((blob) => {
        if (active) setPdfDocument({ term: result.term, blob });
      })
      .catch((error) => {
        console.error("Could not prepare student results PDF.", error);
        if (active) {
          setDownloadError("The PDF could not be generated. Please try again.");
          toast.error("We couldn’t prepare your results PDF. Please try again.");
        }
      });

    return () => {
      active = false;
    };
  }, [result]);

  const handleDownload = () => {
    if (downloadInProgress.current || !pdfReady) return;

    downloadInProgress.current = true;
    setIsDownloading(true);
    setDownloadError("");

    try {
      downloadResultsPdf(
        pdfDocument.blob,
        `${studentData.fullName}-${result.term}-results`,
      );
      toast.success("Your results download has started.");
    } catch (error) {
      console.error("Could not download student results PDF.", error);
      setDownloadError("The PDF could not be generated. Please try again.");
      toast.error("We couldn’t download your results. Please try again.");
    } finally {
      window.setTimeout(() => {
        downloadInProgress.current = false;
        setIsDownloading(false);
      }, 1000);
    }
  };

  return (
    <section
      className={`${styles.studentWrap} ${styles.resultsPage}`}
      aria-labelledby="results-title"
    >
      <div className={styles.resultsHeading}>
        <div>
          <p className="eyebrow">Academic record · 2025/2026</p>
          <h2 id="results-title">Last Session Results</h2>
          <p>Amara Eze · {studentData.className} Science</p>
        </div>
        <div className={styles.downloadAction}>
          <button
            type="button"
            className="button button-primary"
            onClick={handleDownload}
            disabled={!pdfReady || isDownloading}
            aria-busy={!pdfReady || isDownloading}
          >
            {!pdfReady || isDownloading ? (
              <>
                <FaSpinner
                  className={styles.downloadSpinner}
                  aria-hidden="true"
                />
                Preparing PDF...
              </>
            ) : (
              <>
                Download Results <FaArrowRight aria-hidden="true" />
              </>
            )}
          </button>
          {downloadError ? (
            <p className={styles.downloadError} role="alert">
              {downloadError}
            </p>
          ) : null}
        </div>
      </div>
      <div
        className={styles.termTabs}
        role="tablist"
        aria-label="Select results term"
      >
        {studentData.lastSessionResults.map((term, index) => (
          <button
            type="button"
            role="tab"
            key={term.term}
            id={`results-tab-${index}`}
            aria-selected={activeTerm === index}
            aria-controls="results-table-panel"
            className={activeTerm === index ? styles.activeTermTab : ""}
            onClick={() => {
              setActiveTerm(index);
              setDownloadError("");
            }}
          >
            {term.term}
          </button>
        ))}
      </div>
      <div
        id="results-table-panel"
        className={styles.resultsCard}
        role="tabpanel"
        aria-labelledby={`results-tab-${activeTerm}`}
      >
        <div className={styles.resultsTableHeading}>
          <div>
            <h3>{result.term} Report</h3>
            <span>2025/2026 Academic Session</span>
          </div>
          <strong>{studentData.className} · Science</strong>
        </div>
        <div className={styles.tableScroll}>
          <table className={styles.resultsTable}>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              {result.subjects.map((subject) => (
                <tr key={subject.name}>
                  <th scope="row">{subject.name}</th>
                  <td>{subject.score}%</td>
                  <td>
                    <span className={styles.gradeBadge}>{subject.grade}</span>
                  </td>
                  <td>{subject.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.resultNote}>
          This is a sample student portal result for demonstration purposes.
        </p>
      </div>
    </section>
  );
}

function StudentTeachers() {
  return (
    <section className={styles.studentWrap} aria-labelledby="teachers-title">
      <div className={styles.studentTopline}>
        <div>
          <p className="eyebrow">Your learning team</p>
          <h2 id="teachers-title">My Teachers</h2>
        </div>
      </div>
      <div className={styles.simpleCards}>
        {studentData.subjects.map((subject) => (
          <article className={styles.simpleCard} key={subject.name}>
            <span className={styles.simpleCardIcon}>
              <FaChalkboardTeacher aria-hidden="true" />
            </span>
            <div>
              <span>{subject.name}</span>
              <h3>{subject.teacher}</h3>
              <p>Available during school hours</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StudentLibrary() {
  const books = [
    {
      title: "Foundations of Biology",
      author: "A. N. Okeke",
      category: "Biology",
    },
    {
      title: "Essential Chemistry",
      author: "M. A. Bello",
      category: "Chemistry",
    },
    {
      title: "Principles of Physics",
      author: "T. O. Adeyemi",
      category: "Physics",
    },
    {
      title: "Mathematics for Senior Schools",
      author: "C. U. Nwosu",
      category: "Mathematics",
    },
  ];

  return (
    <section className={styles.studentWrap} aria-labelledby="library-title">
      <div className={styles.studentTopline}>
        <div>
          <p className="eyebrow">Explore and learn</p>
          <h2 id="library-title">E-Library</h2>
        </div>
      </div>
      <div className={styles.simpleCards}>
        {books.map((book) => (
          <article className={styles.simpleCard} key={book.title}>
            <span className={styles.simpleCardIcon}>
              <FaBookOpen aria-hidden="true" />
            </span>
            <div>
              <span>{book.category} · E-book</span>
              <h3>{book.title}</h3>
              <p>By {book.author}</p>
            </div>
            <span
              className={styles.sampleLabel}
              aria-label="Download unavailable"
              title="Download unavailable"
            >
              <FaLock aria-hidden="true" />
              Download
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function StudentAttendance() {
  return (
    <section className={styles.studentWrap} aria-labelledby="attendance-title">
      <div className={styles.studentTopline}>
        <div>
          <p className="eyebrow">Your school snapshot</p>
          <h2 id="attendance-title">Attendance</h2>
        </div>
      </div>
      <div className={styles.attendanceCard}>
        <span className={styles.simpleCardIcon}>
          <FaClipboardCheck aria-hidden="true" />
        </span>
        <div>
          <strong>96%</strong>
          <h3>Attendance this term</h3>
          <p>Present 48 days · Absent 2 days · School days 50</p>
        </div>
      </div>
      <p className={styles.resultNote}>
        Attendance figures are sample data for demonstration purposes.
      </p>
    </section>
  );
}

export default StudentDashboardPage;
