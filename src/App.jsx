import React from 'react'


export default function App() {
const name = 'Alok Garg'
const title = 'Product & Data Automation'
const intro = `Hi — I'm ${name}, an automation-minded product/data practitioner at Lowe's. I build workflows and tools that turn manual processes into reliable automations, focusing on data quality, developer ergonomics, and measurable business outcomes.`


const skills = [
'Automation & Orchestration (n8n, Alteryx, Airflow)',
'Cloud Platforms (AWS — S3, CloudFront, Lambda)',
'Data Engineering (BigQuery, SQL, ETL concepts)',
'Scripting (Python, JS) & APIs',
'CI/CD and DevOps (GitHub Actions, Terraform basics)'
]


return (
<div className="page">
<header className="hero">
<div className="container">
<h1>{name}</h1>
<p className="title">{title}</p>
<p className="intro">{intro}</p>
<a className="cta" href="#contact">Contact me</a>
</div>
</header>


<main className="container">
<section id="skills">
<h2>Skills</h2>
<ul className="skills-list">
{skills.map((s) => (
<li key={s}>{s}</li>
))}
</ul>
</section>


<section id="about">
<h2>About</h2>
<p>
I enjoy designing reliable pipelines and small tools that save time and reduce risk. I focus on building
clear observability, small feedback loops, and pragmatic automation that teams can adopt quickly.
</p>
</section>


<section id="contact">
<h2>Contact</h2>
<p>Email: <a href="mailto:alok.garg@lowes.com">alok.garg@lowes.com</a></p>
</section>
</main>


<footer className="site-footer">
<div className="container">© {new Date().getFullYear()} {name} — Built with React + Vite</div>
</footer>
</div>
)
}
