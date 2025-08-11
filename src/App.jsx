import React from "react";
import { Button } from "react-bootstrap"; // Ensure you install React Bootstrap

// Replace these links with your real links (LinkedIn, GitHub, etc.)
const links = {
  email: "mailto:manu.banga@gdgu.org",
  scholar: "https://scholar.google.com/citations?user=ocI9_o0AAAAJ",
  orcid: "https://orcid.org/0000-0002-6764-5634",
  gdguProfile: "https://www.gdgoenkauniversity.com/school-of-engineering/dr-manu-banga",
  youtube: "https://www.youtube.com/channel/UCWx33OXtU2Huy-uDIQajDzw",
  github: "#",
  linkedin: "#",
};

const highlights = [
  { label: "Citations", value: "56+" },
  { label: "h-index", value: "5" },
  { label: "Patents", value: "2+" },
  { label: "Experience", value: "10+ yrs" },
];

const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Intelligent Systems",
  "Software Reliability",
  "Healthcare Analytics",
  "Blockchain",
  "Cloud Services",
];

const publications = [
  {
    title: "Implementation of Machine Learning Techniques in Software Reliability: A Framework",
    venue: "Preprint / Academia (Amity University Collaboration)",
    year: "2023",
    url: "https://www.academia.edu/108854752/Implementation_of_Machine_Learning_Techniques_in_Software_Reliability_A_framework",
  },
  {
    title: "Intelligent Systems for Software Fault Prediction (Selected Works)",
    venue: "SCI/Scopus Indexed Journals",
    year: "2019–2024",
    url: links.scholar,
  },
];

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Dr. Manu Banga</h1>
        <p>Assistant Professor · School of Engineering & Sciences · GD Goenka University</p>
        <div className="social-links">
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
          <a href={links.email}>Email</a>
        </div>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I am an Assistant Professor at GD Goenka University, focusing on AI, ML, Software Reliability, and more. My
          research interests include creating intelligent systems for healthcare analytics, blockchain security, and
          cloud services.
        </p>
      </section>

      <section id="research">
        <h2>Research Focus</h2>
        <ul>
          {interests.map((interest, index) => (
            <li key={index}>{interest}</li>
          ))}
        </ul>
      </section>

      <section id="publications">
        <h2>Publications</h2>
        <ul>
          {publications.map((publication, index) => (
            <li key={index}>
              <a href={publication.url} target="_blank" rel="noreferrer">
                {publication.title}
              </a>
              <p>{publication.venue} · {publication.year}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <div>
          <Button variant="primary" href={links.email}>
            Contact via Email
          </Button>
        </div>
      </section>

      <footer>
        <p>&copy; 2025 Dr. Manu Banga · All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;

