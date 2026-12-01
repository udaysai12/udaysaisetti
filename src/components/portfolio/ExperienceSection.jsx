import { JOBS, SOFT_SKILLS, CERTIFICATIONS } from '../../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="scene">
      <div className="ghost" aria-hidden="true">TRY</div>
      <div className="wrap">
        <div className="s-head">
          <span className="mono" data-b="type" data-l="Scene">
            <b>Scene 05</b> — Track record
          </span>
          <h2 className="s-title" data-b="type" data-l="Heading">
            Experience <span className="sl">/</span>
          </h2>
        </div>

        <div className="exp">
          <div>
            <h3 className="h3m mono" data-b="type" data-l="Label">/ Work</h3>
            {JOBS.map((job) => (
              <div key={`${job.role}-${job.org}`} className="job" data-b="frame" data-l={job.org}>
                <div>
                  <div className="r">{job.role}</div>
                  <div className="o">{job.org}</div>
                </div>
                <span className={job.self ? 'mono self' : 'mono'}>{job.type}</span>
              </div>
            ))}
          </div>

          <div className="side">
            <div>
              <h3 className="h3m mono" data-b="type" data-l="Label">/ Soft skills</h3>
              <div className="chips" data-b="pop" data-l="Skills">
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="h3m mono" data-b="type" data-l="Label">/ Responsibilities &amp; Highlights</h3>
              <div className="chips hot" data-b="pop" data-l="Certs">
                {CERTIFICATIONS.map((cert) => (
                  <span key={cert}>{cert}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
