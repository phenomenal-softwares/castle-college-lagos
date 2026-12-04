import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageFrame from "../../components/PageFrame/PageFrame";

import styles from "./PortalAccessPage.module.css";

function PortalAccessPage({ role, title }) {
  const label = role.charAt(0).toUpperCase() + role.slice(1);
  const dashboardPath = `/portal/${role}/dashboard`;
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    admissionNumber: "",
    password: "",
  });

  const handleStudentLogin = (event) => {
    event.preventDefault();
    sessionStorage.setItem(
      "studentAdmissionNumber",
      credentials.admissionNumber,
    );
    navigate(dashboardPath);
  };

  return (
    <PageFrame className={styles.page}>
      <section className="page-banner banner-portal-inner">
        <div className="container small-banner">
          <p className="eyebrow">Portal preview</p>
          <h1>{title}</h1>
        </div>
      </section>

      <section className="content-section">
        {role === "student" ? (
          <div className={`container ${styles.loginWrap}`}>
            <form className={styles.loginCard} onSubmit={handleStudentLogin}>
              <div className={styles.portalHeader}>
                <img
                  src="/logo.png"
                  alt="Castle Royal Logo"
                  className={styles.logo}
                  width={48}
                  height={48}
                />
                <p className="eyebrow">Student sign in</p>
                <h2>Welcome to your school portal</h2>
                <p className={styles.loginIntro}>
                  Sign in to check your classes, progress and school updates.
                </p>
              </div>
              <label className={styles.loginField}>
                <span>Admission number</span>
                <input
                  type="text"
                  name="admissionNumber"
                  autoComplete="username"
                  placeholder="e.g. CRC/2024/0186"
                  value={credentials.admissionNumber}
                  onChange={(event) =>
                    setCredentials({
                      ...credentials,
                      admissionNumber: event.target.value,
                    })
                  }
                  required
                />
              </label>
              <label className={styles.loginField}>
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(event) =>
                    setCredentials({
                      ...credentials,
                      password: event.target.value,
                    })
                  }
                  required
                />
              </label>
              <button
                type="submit"
                className={`button button-primary ${styles.loginButton}`}
              >
                Sign in to student portal
              </button>
              <p className={styles.demoNote}>
                Demo portal: any admission number and password will work.
              </p>
              <Link to="/portal" className={styles.backLink}>
                Back to all portals
              </Link>
            </form>
          </div>
        ) : (
          <div className="container portal-access-wrap">
            <div className="portal-access-card">
              <h2>{label} portal overview</h2>
              <p>
                This page is a demo preview for the {role} experience. It
                intentionally keeps the portal functional without connecting to
                any real student, staff or school records.
              </p>
              <ul className="check-list">
                <li>Academic update summaries</li>
                <li>School communication timeline</li>
                <li>Dashboard navigation and overview</li>
              </ul>
              <div className="button-row">
                <Link to={dashboardPath} className="button button-primary">
                  Open dashboard preview
                </Link>
                <Link to="/portal" className="button button-secondary">
                  Back to portals
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </PageFrame>
  );
}

export default PortalAccessPage;
