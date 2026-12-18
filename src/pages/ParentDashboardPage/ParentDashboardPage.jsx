import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaArrowRight,
  FaBell,
  FaBookOpen,
  FaCalendarAlt,
  FaChartLine,
  FaCheckCircle,
  FaClipboardCheck,
  FaCommentDots,
  FaDownload,
  FaSpinner,
  FaSignOutAlt,
  FaWallet,
} from "react-icons/fa";
import { motion, useReducedMotion } from "motion/react";
import PageFrame from "../../components/PageFrame/PageFrame";
import { studentData } from "../../data/studentData";
import {
  createResultsPdfBlob,
  downloadResultsPdf,
} from "../../utils/resultsPdf";

import styles from "./ParentDashboardPage.module.css";

const parentName = "Mrs. Ijeoma Eze";
const parentInitials = "IE";

const dashboardDate = new Intl.DateTimeFormat("en-NG", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());

const overviewCards = [
  {
    label: "Current average",
    value: "87.4%",
    detail: "Across 8 subjects",
    icon: FaChartLine,
    accent: "teal",
  },
  {
    label: "Attendance",
    value: "96%",
    detail: "This term",
    icon: FaCheckCircle,
    accent: "blue",
  },
  {
    label: "Assignments",
    value: "03",
    detail: "Due this week",
    icon: FaClipboardCheck,
    accent: "gold",
  },
  {
    label: "School fees",
    value: "Up to date",
    detail: "No payment due",
    icon: FaWallet,
    accent: "plum",
  },
];

function ParentDashboardPage() {
  const shouldReduceMotion = useReducedMotion();
  const [parentPhotoFailed, setParentPhotoFailed] = useState(false);
  const [isDownloadingResults, setIsDownloadingResults] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const [resultsPdf, setResultsPdf] = useState(null);
  const downloadInProgress = useRef(false);
  const hiddenY = shouldReduceMotion ? 0 : 12;
  const hiddenOpacity = shouldReduceMotion ? 1 : 0;
  const itemVariants = {
    hidden: { opacity: hiddenOpacity, y: hiddenY },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" },
    },
  };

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
      terms: studentData.lastSessionResults,
    })
      .then((blob) => {
        if (active) setResultsPdf(blob);
      })
      .catch((error) => {
        console.error("Could not prepare parent results PDF.", error);
        if (active) {
          setDownloadError("The PDF could not be generated. Please try again.");
          toast.error("We couldn’t prepare the results PDF. Please try again.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDownloadResults = () => {
    if (downloadInProgress.current || !resultsPdf) return;

    downloadInProgress.current = true;
    setIsDownloadingResults(true);
    setDownloadError("");

    try {
      downloadResultsPdf(
        resultsPdf,
        `${studentData.fullName}-last-session-results`,
      );
      toast.success("Your results download has started.");
    } catch (error) {
      console.error("Could not download parent results PDF.", error);
      setDownloadError("The PDF could not be generated. Please try again.");
      toast.error("We couldn’t download the results. Please try again.");
    } finally {
      window.setTimeout(() => {
        downloadInProgress.current = false;
        setIsDownloadingResults(false);
      }, 1000);
    }
  };
  const staggerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.08,
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
      },
    },
  };

  return (
    <PageFrame className={styles.page}>
      <section className={`content-section ${styles.dashboardContent}`}>
        <div className={`container ${styles.dashboard}`}>
          <motion.header
            className={styles.welcomePanel}
            initial={{ opacity: hiddenOpacity, y: hiddenY }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              ease: "easeOut",
            }}
          >
            <div className={styles.welcomeCopy}>
              <p className={styles.welcomeEyebrow}>
                <span className={styles.liveDot} />
                Parent portal <span aria-hidden="true">·</span>{" "}
                {studentData.session} session
              </p>
              <h1>
                Welcome back, <span>Ijeoma.</span>
              </h1>
              <p className={styles.welcomeMessage}>
                Stay close to Amara’s learning journey. Here’s the latest from
                school.
              </p>
              <div className={styles.welcomeMeta}>
                <span>
                  <FaCalendarAlt aria-hidden="true" />
                  {dashboardDate}
                </span>
                <span>
                  <FaBookOpen aria-hidden="true" />
                  {studentData.term}
                </span>
              </div>
            </div>
            <div className={styles.welcomeActions}>
              <div className={styles.parentIdentity}>
                {parentPhotoFailed ? (
                  <span
                    className={styles.parentAvatar}
                    role="img"
                    aria-label={`${parentName} initials`}
                  >
                    {parentInitials}
                  </span>
                ) : (
                  <img
                    className={styles.parentAvatar}
                    src="https://media.istockphoto.com/id/2243309223/photo/portrait-of-young-african-model-with-a-beautiful-makeup-in-studio.jpg?s=612x612&w=0&k=20&c=imb-EjMm4j_k-pyM8v2U1Gc9923yhCxbvb_jZlvyMOc="
                    alt={parentName}
                    onError={() => setParentPhotoFailed(true)}
                  />
                )}
                <span>
                  <strong>{parentName}</strong>
                  <small>Parent of {studentData.preferredName}</small>
                </span>
              </div>
              <div className={styles.actionLinks}>
                <a className={styles.progressButton} href="#academic-progress">
                  View academic progress
                  <FaArrowRight aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className={styles.downloadButton}
                  onClick={handleDownloadResults}
                  disabled={!resultsPdf || isDownloadingResults}
                  aria-busy={!resultsPdf || isDownloadingResults}
                >
                  {!resultsPdf || isDownloadingResults ? (
                    <>
                      <FaSpinner
                        className={styles.downloadSpinner}
                        aria-hidden="true"
                      />
                      Preparing PDF...
                    </>
                  ) : (
                    <>
                      <FaDownload aria-hidden="true" />
                      Download Last Session Results
                    </>
                  )}
                </button>
                {downloadError ? (
                  <span className={styles.downloadError} role="alert">
                    {downloadError}
                  </span>
                ) : null}
                <Link className={styles.signOut} to="/portal/parent">
                  <FaSignOutAlt aria-hidden="true" />
                  Sign out
                </Link>
              </div>
            </div>
            <span className={styles.welcomeGlow} aria-hidden="true" />
          </motion.header>

          <motion.section
            className={styles.statsGrid}
            aria-label="Learner overview"
            variants={staggerVariants}
            initial="hidden"
            animate="visible"
          >
            {overviewCards.map(
              ({ label, value, detail, icon: Icon, accent }) => (
                <motion.article
                  className={styles.statCard}
                  key={label}
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                >
                  <span className={`${styles.statIcon} ${styles[accent]}`}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={styles.statLabel}>{label}</span>
                  <strong className={styles.statValue}>{value}</strong>
                  <span className={styles.statDetail}>{detail}</span>
                </motion.article>
              ),
            )}
          </motion.section>

          <motion.div
            className={styles.dashboardGrid}
            variants={staggerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.section
              className={styles.panel}
              id="academic-progress"
              aria-labelledby="progress-title"
              variants={itemVariants}
            >
              <div className={styles.panelHeading}>
                <div>
                  <p className={styles.panelEyebrow}>Academic snapshot</p>
                  <h2 id="progress-title">Amara’s progress</h2>
                </div>
                <span className={styles.panelHeadingIcon}>
                  <FaChartLine aria-hidden="true" />
                </span>
              </div>
              <div className={styles.learnerSummary}>
                <span className={styles.learnerAvatar} aria-hidden="true">
                  AE
                </span>
                <span className={styles.learnerName}>
                  <strong>{studentData.fullName}</strong>
                  <small>
                    {studentData.className} · {studentData.stream}
                  </small>
                </span>
                <span className={styles.termBadge}>{studentData.term}</span>
              </div>
              <div className={styles.subjectList}>
                {studentData.subjects.slice(0, 5).map((subject) => (
                  <div className={styles.subjectItem} key={subject.name}>
                    <div className={styles.subjectHeading}>
                      <span>{subject.name}</span>
                      <strong>{subject.score}</strong>
                    </div>
                    <div
                      className={styles.progressTrack}
                      role="progressbar"
                      aria-label={`${subject.name} score`}
                      aria-valuenow={subject.progress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      <motion.span
                        initial={{
                          width: shouldReduceMotion
                            ? `${subject.progress}%`
                            : 0,
                        }}
                        animate={{ width: `${subject.progress}%` }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.65,
                          delay: shouldReduceMotion ? 0 : 0.15,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className={styles.panelFootnote}>
                Progress is based on the latest sample assessment records.
              </p>
            </motion.section>

            <motion.section
              className={styles.panel}
              aria-labelledby="events-title"
              variants={itemVariants}
            >
              <div className={styles.panelHeading}>
                <div>
                  <p className={styles.panelEyebrow}>Plan ahead</p>
                  <h2 id="events-title">Upcoming events</h2>
                </div>
                <span className={styles.panelHeadingIcon}>
                  <FaCalendarAlt aria-hidden="true" />
                </span>
              </div>
              <div className={styles.eventList}>
                {studentData.events.map((event) => (
                  <article className={styles.eventItem} key={event.title}>
                    <span className={styles.eventDate}>
                      <strong>{event.date}</strong>
                      <small>{event.month}</small>
                    </span>
                    <span className={styles.eventDetails}>
                      <strong>{event.title}</strong>
                      <small>{event.time}</small>
                    </span>
                    <FaArrowRight
                      className={styles.eventArrow}
                      aria-hidden="true"
                    />
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.section
              className={styles.panel}
              aria-labelledby="updates-title"
              variants={itemVariants}
            >
              <div className={styles.panelHeading}>
                <div>
                  <p className={styles.panelEyebrow}>Stay in the loop</p>
                  <h2 id="updates-title">Notices & reminders</h2>
                </div>
                <span className={styles.panelHeadingIcon}>
                  <FaBell aria-hidden="true" />
                </span>
              </div>
              <div className={styles.noticeList}>
                {studentData.notices.map((notice) => (
                  <article className={styles.noticeItem} key={notice.title}>
                    <span className={styles.noticeIcon}>
                      <FaBell aria-hidden="true" />
                    </span>
                    <div className={styles.noticeDetails}>
                      <span>{notice.tag}</span>
                      <h3>{notice.title}</h3>
                      <p>{notice.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.aside
              className={styles.contactCard}
              aria-labelledby="contact-title"
              variants={itemVariants}
            >
              <span className={styles.contactIcon}>
                <FaCommentDots aria-hidden="true" />
              </span>
              <p className={styles.panelEyebrow}>We’re here to help</p>
              <h2 id="contact-title">Let’s keep the conversation open.</h2>
              <p>
                Have a question about Amara’s learning or school life? Our team
                is ready to help.
              </p>
              <Link to="/contact" className={styles.contactLink}>
                Contact the school
                <FaArrowRight aria-hidden="true" />
              </Link>
              <span className={styles.contactAccent} aria-hidden="true" />
            </motion.aside>
          </motion.div>

          <p className={styles.demoNote}>
            Parent portal preview <span aria-hidden="true">·</span> Sample data
            for demonstration purposes
          </p>
        </div>
      </section>
    </PageFrame>
  );
}

export default ParentDashboardPage;
