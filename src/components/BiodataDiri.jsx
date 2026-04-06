import './BiodataDiri.css'
import fotoNafisa from '../assets/foto.jpg'

function Name() {
  return <h1 className="biodata-name">Nafisa Tahera</h1>
}

function ProfilePhoto() {
  return (
    <div className="biodata-photo">
<<<<<<< HEAD
      <img src="/foto.jpg" width="150" alt="Foto Nafisa" />
=======
      <img src={fotoNafisa} width="150" alt="Foto Nafisa" />
>>>>>>> 76183d8f1b25f6595a966b39f1fb6ac0ffcb232a
    </div>
  )
}

function About() {
  return (
    <section className="biodata-card">
      <h2>Tentang Saya</h2>
      <p>Saya Nafisa Tahera, lahir tahun 2006 di Rokan Hilir. Saat ini saya mahasiswa D4 Sistem Informasi (Prodi: Sistem Informasi) generasi 24 di Politeknik Caltex Riau.</p>
    </section>
  )
}

<<<<<<< HEAD
function Skills() {
=======
function StudentId() {
>>>>>>> 76183d8f1b25f6595a966b39f1fb6ac0ffcb232a
  return (
    <section className="biodata-card">
      <h3>NIM</h3>
      <p>2457301106</p>
    </section>
  )
}

function Education() {
  return (
    <section className="biodata-card">
      <h3>Pendidikan</h3>
      <p>Politeknik Caltex Riau</p>
      <p>Program Studi: Sistem Informasi</p>
    </section>
  )
}

function Hobbies() {
  return (
    <section className="biodata-card">
      <h3>Hobi</h3>
      <ul>
        <li>Badminton</li>
        <li>Membaca</li>
      </ul>
    </section>
  )
}

function Contact() {
  return (
    <section className="biodata-card biodata-contact">
      <h3>Kontak</h3>
      <p>
        <span role="img" aria-label="gmail">✉️</span> Gmail: <a href="mailto:nafisa24si@mahasiswa.pcr.ac.id">nafisa24si@mahasiswa.pcr.ac.id</a>
      </p>
      <p>
        <span role="img" aria-label="instagram">📸</span> Instagram: <a href="https://instagram.com/nafisa.ie" target="_blank" rel="noreferrer">@nafisa.ie</a>
      </p>
      <p>
        <span role="img" aria-label="phone">📞</span> WhatsApp: +62 812-3456-7890
      </p>
    </section>
  )
}

function BiodataDiri() {
  return (
    <article className="biodata-container">
      <ProfilePhoto />
      <Name />
      <About />
      <StudentId />
      <Education />
      <Hobbies />
      <Contact />
    </article>
  )
}

<<<<<<< HEAD
=======
export default BiodataDiri
>>>>>>> 76183d8f1b25f6595a966b39f1fb6ac0ffcb232a
