import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatNewsDate, newsData } from '../../data/newsData'
import PageFrame from '../../components/PageFrame/PageFrame'

import styles from './NewsPage.module.css'

const categories = ['All', ...new Set(newsData.map((story) => story.category))]

function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredNews =
    activeCategory === 'All'
      ? newsData
      : newsData.filter((story) => story.category === activeCategory)

  return (
    <PageFrame className={styles.page}>
      <section className="page-banner banner-news">
        <div className="container">
          <p className="eyebrow">News & announcements</p>
          <h1>Stories, milestones and ideas from our community.</h1>
          <p className={styles.bannerIntro}>
            A closer look at the learning, people and moments shaping life at Castle Royal.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className={styles.sectionIntro}>
            <div>
              <p className="eyebrow">The latest</p>
              <h2>From around Castle Royal</h2>
            </div>
            <p>Catch up on classroom discoveries, community events and important school updates.</p>
          </div>
          <div className={styles.filters} role="group" aria-label="Filter news by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`${styles.filterButton} ${activeCategory === category ? styles.activeFilter : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className={`news-grid ${styles.newsGrid}`}>
            {filteredNews.map((story) => (
              <Link
                key={story.id}
                to={`/news/${story.id}`}
                className="news-card-link"
                aria-label={`Read ${story.title}`}
              >
                <article className={`news-card ${styles.newsCard}`}>
                  <img className="news-card-image" src={story.imageUrl} alt="" />
                  <div className="news-card-copy">
                    <div className={styles.cardMeta}>
                      <span className="tag">{story.category}</span>
                      <time dateTime={story.date}>{formatNewsDate(story.date)}</time>
                    </div>
                    <h3>{story.title}</h3>
                    <span className={styles.readMore}>Read story <span aria-hidden="true">→</span></span>
                  </div>
                </article>
              </Link>
            ))}
            {filteredNews.length === 0 ? (
              <p className={styles.emptyState} role="status">
                There are no updates in this category yet.
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </PageFrame>
  )
}

export default NewsPage
