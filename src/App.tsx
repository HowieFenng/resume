import { useEffect } from 'react'
import { content, profile, type Lang } from './content'

function remember(lang: Lang) {
  try {
    localStorage.setItem('jason-lang', lang)
  } catch {
    /* Private mode can block storage; the link still changes the page. */
  }
}

function formatEnd(end: string, present: string) {
  return end === 'present' ? present : end
}

function languageHref(next: Lang) {
  const base = import.meta.env.BASE_URL
  const path = base.endsWith('/') ? base : `${base}/`
  return `${path}?lang=${next}`
}

function joinList(items: string[], lang: Lang) {
  return items.join(lang === 'zh' ? '、' : ', ')
}

function renderPoint(point: string, links?: { phrase: string; href: string }[]) {
  const link = links?.find((item) => point.includes(item.phrase))
  if (!link) return point
  const index = point.indexOf(link.phrase)
  return (
    <>
      {point.slice(0, index)}
      <a href={link.href} target="_blank" rel="noreferrer">
        {link.phrase}
      </a>
      {point.slice(index + link.phrase.length)}
    </>
  )
}

export function App({ lang }: { lang: Lang }) {
  const t = content[lang]

  useEffect(() => {
    document.title = `${profile.name} · ${t.role}`
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.summary.join(' '))
  }, [lang, t.role, t.summary])

  return (
    <div className="page">
      <header className="masthead">
        <nav className="lang-switch" aria-label={t.languageLabel}>
          {lang === 'zh' ? (
            <span aria-current="page">中文</span>
          ) : (
            <a href={languageHref('zh')} onClick={() => remember('zh')}>
              中文
            </a>
          )}
          {lang === 'en' ? (
            <span aria-current="page">EN</span>
          ) : (
            <a href={languageHref('en')} onClick={() => remember('en')}>
              EN
            </a>
          )}
        </nav>
        <h1>{profile.name}</h1>
        <div className="identity-row">
          <p className="role">{t.role}</p>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        {profile.linkedin ? (
          <p className="linkedin">
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
        ) : null}
      </header>

      <main>
        <section className="block" aria-labelledby="overview-title">
          <h2 id="overview-title">{t.sections.overview}</h2>
          {t.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="block" aria-labelledby="skills-title">
          <h2 id="skills-title">{t.sections.skills}</h2>
          {t.skillGroups.map((group) => (
            <p className="skill-line" key={group.label}>
              <strong>{group.label}</strong>
              {t.labels.colon}
              {group.items ? joinList(group.items, lang) : null}
              {group.items && group.detail ? (lang === 'zh' ? '。' : '. ') : null}
              {group.detail}
            </p>
          ))}
        </section>

        <section className="block" aria-labelledby="experience-title">
          <h2 id="experience-title">{t.sections.experience}</h2>
          {t.jobs.map((job) => {
            const groupLabel = job.variant === 'work' ? t.labels.work : t.labels.highlights
            const projectLabel = job.variant === 'work' ? t.labels.work : t.labels.projects
            return (
              <article className="job" key={`${job.company}-${job.start}`}>
                <h3>
                  {job.company} — {job.title}
                </h3>
                <p className="job-period">
                  {job.start} – {formatEnd(job.end, t.present)}
                </p>
                <p>{job.intro}</p>
                {job.stack ? (
                  <p className="job-stack">
                    <strong>{t.labels.stack}</strong>
                    {t.labels.colon}
                    {job.stack}
                  </p>
                ) : null}
                {job.highlights ? (
                  <>
                    <h4>{groupLabel}</h4>
                    <ul className="bullets">
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {job.projects ? (
                  <>
                    <h4>{projectLabel}</h4>
                    <ul className="bullets">
                      {job.projects.map((project) =>
                        project.points.length === 1 ? (
                          <li key={project.name}>
                            <strong>{project.name}</strong>
                            {t.labels.colon}
                            {renderPoint(project.points[0], project.links)}
                          </li>
                        ) : (
                          <li key={project.name}>
                            <strong>{project.name}</strong>
                            {t.labels.colon}
                            <ul>
                              {project.points.map((point) => (
                                <li key={point}>{renderPoint(point, project.links)}</li>
                              ))}
                            </ul>
                          </li>
                        ),
                      )}
                    </ul>
                  </>
                ) : null}
              </article>
            )
          })}
        </section>
      </main>
    </div>
  )
}
