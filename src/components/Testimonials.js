import React from 'react';
import App from '../App';

const reviews = [
{ name: 'Aisha K.', text: 'I improved from 6.0 to 7.5 in 3 months. The mock tests and personal feedback were invaluable.' },
{ name: 'Rahul S.', text: 'Mock tests are so close to the real exam — the analytics helped me focus my weak spots.' },
{ name: 'Maya P.', text: 'The AI band scorer gave me realistic expectations and my mentor helped me reach them.' }
];


export default function Testimonials() {
return (
<section id="testimonials" className="testimonials">
<div className="container">
<h2 className="section-title">Student Testimonials</h2>
<div className="review-row">
{reviews.map((r, i) => (
<blockquote key={i} className="review">
<p>“{r.text}”</p>
<footer>— {r.name}</footer>
</blockquote>
))}
</div>
</div>
</section>
);
}