import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBookOpen,
  FaBullhorn,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaClock,
  FaSignOutAlt,
  FaUsers,
} from "react-icons/fa";
import { motion, useReducedMotion } from "motion/react";
import PageFrame from "../../components/PageFrame/PageFrame";

import styles from "./TeacherDashboardPage.module.css";

const teachingStats = [
  {
    label: "Active classes",
    value: "06",
    detail: "Across JSS and SS",
    icon: FaChalkboardTeacher,
    accent: "teal",
  },
  {
    label: "Learners",
    value: "148",
    detail: "On your class register",
    icon: FaUsers,
    accent: "gold",
  },
  {
    label: "Scripts to review",
    value: "61",
    detail: "Across 3 assessments",
    icon: FaClipboardCheck,
    accent: "blue",
  },
  {
    label: "Lessons today",
    value: "04",
    detail: "Across your timetable",
    icon: FaCalendarAlt,
    accent: "plum",
  },
];

const todaySchedule = [
  {
    time: "8:00 AM",
    endTime: "8:40 AM",
    subject: "Mathematics",
    group: "JSS 3 · Blue",
    room: "Room 08",
  },
  {
    time: "9:40 AM",
    endTime: "10:20 AM",
    subject: "Mathematics",
    group: "SS 2 · Science",
    room: "Room 12",
  },
  {
    time: "11:20 AM",
    endTime: "12:00 PM",
    subject: "Further Mathematics",
    group: "SS 3 · Science",
    room: "Room 14",
  },
  {
    time: "1:00 PM",
    endTime: "1:40 PM",
    subject: "Mathematics",
    group: "SS 1 · Gold",
    room: "Room 10",
  },
];

const markingQueue = [
  {
    className: "SS 2 · Science",
    assignment: "Quadratic equations",
    submissions: "24 scripts",
    due: "Due today",
  },
  {
    className: "JSS 3 · Blue",
    assignment: "End-of-topic assessment",
    submissions: "21 scripts",
    due: "Due 9 Dec",
  },
  {
    className: "SS 3 · Science",
    assignment: "Further maths practice",
    submissions: "16 scripts",
    due: "Due 11 Dec",
  },
];

const staffNotices = [
  {
    date: "Today · 2:30 PM",
    title: "Mathematics department check-in",
    detail: "Staffroom · Bring this week's lesson notes",
  },
  {
    date: "Friday · 11 Dec",
    title: "Continuous assessment marks",
    detail: "Submit term marks to the academic office",
  },
];

const dashboardDate = new Intl.DateTimeFormat("en-NG", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());
const isWeekend = [0, 6].includes(new Date().getDay());

function getGreeting() {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 17
      ? "Good afternoon"
      : "Good evening";
}

function TeacherDashboardPage() {
  const shouldReduceMotion = useReducedMotion();
  const [teacherPhotoFailed, setTeacherPhotoFailed] = useState(false);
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
                Teacher portal <span aria-hidden="true">·</span> 2026/2027
              </p>
              <h1>
                {getGreeting()}, <span>Mr. Daniel.</span>
              </h1>
              <p className={styles.welcomeMessage}>
                {isWeekend
                  ? "It’s the weekend. Take a well-deserved break and return refreshed for the week ahead."
                  : "Your teaching day, at a glance. Here’s what’s happening across your classes."}
              </p>
              <div className={styles.welcomeMeta}>
                <span>
                  <FaCalendarAlt aria-hidden="true" />
                  {dashboardDate}
                </span>
                <span>
                  <FaBookOpen aria-hidden="true" />
                  Mathematics Department
                </span>
              </div>
            </div>
            <div className={styles.welcomeActions}>
              <div className={styles.teacherIdentity}>
                {teacherPhotoFailed ? (
                  <span
                    className={styles.teacherAvatar}
                    role="img"
                    aria-label="Daniel Eze initials"
                  >
                    DE
                  </span>
                ) : (
                  <img
                    className={styles.teacherAvatar}
                    src="https://media.istockphoto.com/id/2261668572/photo/handsome-young-african-man-head-shot-portrait-against-big-window.jpg?s=612x612&w=0&k=20&c=JCJz1EAgWJJFlMUqxSwARMhcOgCk4lWRYL4LSIre904="
                    alt="Mr. Daniel Eze"
                    onError={() => setTeacherPhotoFailed(true)}
                  />
                )}
                <span>
                  <strong>Mr. Daniel Eze</strong>
                  <small>Mathematics teacher</small>
                </span>
              </div>
              {isWeekend ? null : (
                <a className={styles.scheduleButton} href="#today-schedule">
                  View today’s schedule
                  <FaArrowRight aria-hidden="true" />
                </a>
              )}
              <Link className={styles.signOut} to="/portal/teacher">
                <FaSignOutAlt aria-hidden="true" />
                Sign out
              </Link>
            </div>
            <span className={styles.welcomeGlow} aria-hidden="true" />
          </motion.header>

          {isWeekend ? (
            <motion.section
              className={`${styles.panel} ${styles.weekendPanel}`}
              aria-labelledby="weekend-title"
              variants={itemVariants}
            >
              <span className={styles.weekendIcon}>
                <FaCalendarAlt aria-hidden="true" />
              </span>
              <div>
                <p className={styles.panelEyebrow}>Enjoy your weekend</p>
                <h2 id="weekend-title">Time to rest and recharge</h2>
                <p>
                  There are no classes on today’s dashboard. Enjoy some time
                  away from the timetable, and your teaching overview will be
                  ready for the new week.
                </p>
              </div>
            </motion.section>
          ) : (
            <>
          <motion.section
            className={styles.statsGrid}
            aria-label="Teaching overview"
            variants={staggerVariants}
            initial="hidden"
            animate="visible"
          >
            {teachingStats.map(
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
              className={`${styles.panel} ${styles.schedulePanel}`}
              id="today-schedule"
              aria-labelledby="schedule-title"
              variants={itemVariants}
            >
              <div className={styles.panelHeading}>
                <div>
                  <p className={styles.panelEyebrow}>
                    Teaching plan · First term
                  </p>
                  <h2 id="schedule-title">Today’s schedule</h2>
                </div>
                <span className={styles.panelHeadingIcon}>
                  <FaClock aria-hidden="true" />
                </span>
              </div>
              <div className={styles.scheduleList}>
                {todaySchedule.map((lesson) => (
                  <article
                    className={styles.scheduleItem}
                    key={`${lesson.time}-${lesson.group}`}
                  >
                    <time className={styles.lessonTime}>{lesson.time}</time>
                    <span
                      className={styles.timelineMarker}
                      aria-hidden="true"
                    />
                    <div className={styles.lessonDetails}>
                      <h3>{lesson.subject}</h3>
                      <p>
                        {lesson.group} <span aria-hidden="true">·</span>{" "}
                        {lesson.room}
                      </p>
                    </div>
                    <time className={styles.lessonEnd}>{lesson.endTime}</time>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.section
              className={`${styles.panel} ${styles.markingPanel}`}
              aria-labelledby="marking-title"
              variants={itemVariants}
            >
              <div className={styles.panelHeading}>
                <div>
                  <p className={styles.panelEyebrow}>Keep learning moving</p>
                  <h2 id="marking-title">Marking queue</h2>
                </div>
                <span className={styles.queueCount}>61 to review</span>
              </div>
              <div className={styles.markingList}>
                {markingQueue.map((item) => (
                  <article className={styles.markingItem} key={item.assignment}>
                    <span className={styles.markingIcon}>
                      <FaClipboardCheck aria-hidden="true" />
                    </span>
                    <div className={styles.markingDetails}>
                      <span>{item.className}</span>
                      <h3>{item.assignment}</h3>
                      <p>{item.submissions}</p>
                    </div>
                    <span className={styles.dueDate}>{item.due}</span>
                  </article>
                ))}
              </div>
              <p className={styles.panelFootnote}>
                Sample assessment data for this portal preview.
              </p>
            </motion.section>

            <motion.section
              className={`${styles.panel} ${styles.noticePanel}`}
              aria-labelledby="notices-title"
              variants={itemVariants}
            >
              <div className={styles.panelHeading}>
                <div>
                  <p className={styles.panelEyebrow}>From the school office</p>
                  <h2 id="notices-title">Staff notices</h2>
                </div>
                <span className={styles.panelHeadingIcon}>
                  <FaBullhorn aria-hidden="true" />
                </span>
              </div>
              <div className={styles.noticeList}>
                {staffNotices.map((notice) => (
                  <article className={styles.noticeItem} key={notice.title}>
                    <span className={styles.noticeMarker} aria-hidden="true" />
                    <div>
                      <time>{notice.date}</time>
                      <h3>{notice.title}</h3>
                      <p>{notice.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </motion.section>

            <motion.aside
              className={styles.encouragementCard}
              aria-label="Teacher encouragement"
              variants={itemVariants}
            >
              <span className={styles.encouragementIcon}>
                <FaChalkboardTeacher aria-hidden="true" />
              </span>
              <p className={styles.panelEyebrow}>A note for today</p>
              <h2>Every lesson is a chance to make a difference.</h2>
              <p>
                Thank you for the care and commitment you bring to your
                learners.
              </p>
              <span className={styles.encouragementAccent} aria-hidden="true" />
            </motion.aside>
          </motion.div>
            </>
          )}

          <p className={styles.demoNote}>
            Teacher portal preview <span aria-hidden="true">·</span> Sample data
            for demonstration purposes
          </p>
        </div>
      </section>
    </PageFrame>
  );
}

export default TeacherDashboardPage;
