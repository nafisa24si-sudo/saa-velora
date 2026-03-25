import './BiodataDiri.css'

function Name() {
  return <h1 className="biodata-name">Nafisa "Nafi" (alias Abstract Sky)</h1>
}

function ProfilePhoto() {
  return (
    <div className="biodata-photo">
      <img src="https://via.placeholder.com/160" alt="Nafisa" />
    </div>
  )
}

function About() {
  return (
    <section className="biodata-card">
      <h2>Tentang Saya</h2>
      <p>Saya sedang belajar React dan membuat portofolio pribadi sebagai tugas.</p>
    </section>
  )
}

function Skills() {
  const skillList = ['React', 'HTML', 'CSS', 'JavaScript', 'Git', 'Vite']
  return (
    <section className="biodata-card">
      <h3>Skill Utama</h3>
      <ul>
        {skillList.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

function Education() {
  return (
    <section className="biodata-card">
      <h3>Pendidikan</h3>
      <p>SMA - SMAN 1 Jakarta (2020-2023)</p>
    </section>
  )
}

function Projects() {
  return (
    <section className="biodata-card">
      <h3>Proyek</h3>
      <ol>
        <li>Website Portofolio React</li>
        <li>Aplikasi TodoList Vite</li>
      </ol>
    </section>
  )
}

function Contact() {
  return (
    <section className="biodata-card">
      <h3>Kontak</h3>
      <p>Email: nafisa@example.com</p>
      <p>LinkedIn: linkedin.com/in/nafisa</p>
    </section>
  )
}

function BiodataDiri() {
  return (
    <article className="biodata-container">
      <ProfilePhoto />
      <Name />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
    </article>
  )
}

export default BiodataDiri
