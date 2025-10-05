import React from 'react';


const features = [
{
title: 'Speaking Practice',
desc: 'One-on-one mock speaking with feedback and score breakdowns.',
icon: '🎤'
},
{
title: 'Mock Tests',
desc: 'Timed, exam-style mocks with analytics and heatmaps.',
icon: '📝'
},
{
title: 'AI Band Score',
desc: 'Instant band prediction for Writing & Speaking using AI.',
icon: '🤖'
},
{
title: 'Personal Mentorship',
desc: 'Study plans and weekly mentor check-ins to track progress.',
icon: '🧭'
}
];


export default function Features() {
return (
<section id="features" className="features">
<div className="container">
<h2 className="section-title">What we offer</h2>
<p className="section-sub">Focused services that improve your band score quickly and measurably.</p>


<div className="cards">
{features.map((f, i) => (
<article key={i} className="card">
<div className="card-icon">{f.icon}</div>
<h3>{f.title}</h3>
<p>{f.desc}</p>
<a href="#contact" className="card-link">Learn more →</a>
</article>
))}
</div>
</div>
</section>
);
}