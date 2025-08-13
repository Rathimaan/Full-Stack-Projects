import React from 'react';
import './PastEvents.css';

const PastEvents = () => {
  return (
    <section className="past-events">
      <h2>Past Events</h2>
      <div className="event-cards">
        <div className="event-card">
          <h3>Tech Symposium 2025</h3>
          <p>Deep dive into emerging technologies with expert panels and workshops.</p>
        </div>
        <div className="event-card">
          <h3>AI Hackathon</h3>
          <p>48-hour coding marathon where students built impactful AI solutions.</p>
        </div>
        <div className="event-card">
          <h3>Career Fair</h3>
          <p>Connected students with top recruiters and industry professionals.</p>
        </div>
      </div>
    </section>
  );
};

export default PastEvents;
