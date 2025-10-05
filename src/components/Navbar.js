import React, { useState } from 'react';


export default function Navbar() {
const [open, setOpen] = useState(false);
return (
<header className="nav">
<div className="container nav-inner">
<div className="brand">
<div className="logo">IELTS<span>Up</span></div>
<div className="tag">Achieve your band</div>
</div>


<nav className={"nav-links " + (open ? 'open' : '')}>
<a href="#features">Features</a>
<a href="#testimonials">Testimonials</a>
<a href="#courses">Courses</a>
<a href="#contact">Contact</a>
<button className="btn small">Book Trial</button>
</nav>


<button className="hamburger" onClick={() => setOpen(!open)} aria-label="menu">
<span />
<span />
<span />
</button>
</div>
</header>
);
}