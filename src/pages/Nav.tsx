import React, { useState } from 'react'

function Nav() {
  const [activeSection, setActiveSection] = useState("hero");
   const [scrolled, setScrolled] = useState(false);
    const links = ["hero", "skills", "projects", "timeline", "contact"];
  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
       <div className="nav_logo">
        <span className="nav_logo-bracket">&lt;</span>
        <span className="nav_logo-name">dev</span>
        <span className="nav_logo-bracket">/&gt;</span>
      </div>
      <ul className='nav_links'>
        {links.map((link) => (
          <li key={link} >
            <a href={`#${link}`} 
            className={`nav_link ${activeSection === link ? "nav_link--active" : ""}`}
            ><span className="nav_link-num">
                {String(links.indexOf(link) + 1).padStart(2, "0")}.
              </span>
              {link}</a>
          </li>
        ))}
      </ul>
      <a
        href="#resume"
        className="nav_cta"
        onClick={(e) => { e.preventDefault(); document.getElementById("resume-modal")?.style.setProperty("display", "flex"); }}

      >
        [ resume ]
      </a>
    </nav>
  )
}

export default Nav