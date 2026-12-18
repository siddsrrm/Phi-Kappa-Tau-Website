import React from 'react'
import * as styles from './ContactUs.module.css'

export const ContactUs = () => {
  const contacts = [
    {
      role: "President",
      people: [{ name: "Solomon Wakin", major: "Physics, Philosophy '29", phone: "(650) 304-7054", email: "president.phitaupurdue@gmail.com" }]
    },
    {
      role: "Vice President",
      people: [{ name: "Amit Chathoth", major: "Data Science '27" }]
    },
    {
      role: "Treasurer",
      people: [{ name: "Dhruv Ghosh", major: "Computer Engineering '29", email: "treasurer.phitaupurdue@gmail.com" }]
    },
    {
      role: "Risk Manager",
      people: [{ name: "Colin Manzuk", major: "Engineering '30"}]
    },
    {
      role: "House Manager",
      people: [{ name: "Michael Ballinger", major: "Biology (Pre-Med) '30"}]
    },
    {
      role: "Alumni Relations",
      people: [{ name: "Steve Roehrig", major: "Engineering '30"}]
    },
    {
      role: "Recruitment",
      people: [
        { name: "Alex Brugh", major: "Mechanical Engineering '28", phone: "(317) 438-1893" },
      ]
    },
    {
      role: "Philanthropy",
      people: [{ name: "Tommy Devost", major: "Engineering '30"}]
    },
    {
      role: "Scholarship",
      people: [{ name: "Thomas Rosner", major: "Engineering '30"}]
    }
  ]

  return (
    <div>
      <div className={styles.topContainer}>
        <h2 className={styles.header}>Contact Us</h2>
        <span className={styles.middleText}>
          Reach out to our executive team directly with questions about rush, life as an active, or anything else about Phi Kappa Tau.
        </span>
      </div>

      <div className={styles.bottomContainer}>
        <h2 className={styles.sectionHeader}>Executive Contacts</h2>

        <div className={styles.cardGrid}>
          {contacts.map((group) => (
            <article key={group.role} className={styles.card}>
              <h3 className={styles.cardTitle}>{group.role}</h3>

              <div className={styles.peopleList}>
                {group.people.map((person) => (
                  <div key={`${group.role}-${person.name}`} className={styles.person}>
                    <span className={styles.personName}>{person.name}</span>
                    <span className={styles.major}>{person.major}</span>
                    {person.phone && (
                      <a className={styles.phone} href={`tel:${person.phone.replace(/[^\d]/g, '')}`}>
                        {person.phone}
                      </a>
                    )}
                    {person.email && (
                      <a className={styles.email} href={`mailto:${person.email}`}>
                        {person.email}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
