import { Link, useParams } from 'react-router-dom'
import { formatNewsDate, newsData } from '../../data/newsData'
import NotFoundPage from '../NotFoundPage/NotFoundPage'
import PageFrame from '../../components/PageFrame/PageFrame'

import styles from './NewsPage.module.css'

function NewsDetailPage() {
  const { id } = useParams()
  const story = newsData.find((item) => item.id === id)

  if (!story) {
    return <NotFoundPage />
  }

  return (
    <PageFrame className={styles.page}>
      <article className={styles.article}>
        <div className={`container ${styles.articleContainer}`}>
          <Link to="/news" className={styles.backLink}>← Back to all stories</Link>
          <div className={styles.articleHeader}>
            <span className="tag">{story.category}</span>
            <time dateTime={story.date}>{formatNewsDate(story.date)}</time>
            <h1>{story.title}</h1>
            <p>News from the Castle Royal College community</p>
          </div>
          <img className={styles.articleImage} src={story.imageUrl} alt="" />
          <div className={styles.articleBody}>
            {story.excerpt.split('\n\n').map((paragraph, index) => (
              <p key={`${story.id}-paragraph-${index}`}>{paragraph}</p>
            ))}
          </div>
          <Link to="/news" className={styles.backLink}>← Explore more stories</Link>
        </div>
      </article>
    </PageFrame>
  )
}

export default NewsDetailPage
