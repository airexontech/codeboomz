import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  const location = useLocation();

  return (
    <>
      <Seo
        title="Page Not Found | Code Boomz"
        description="The page you are looking for does not exist. Browse Code Boomz courses or get in touch with our admissions team."
        path={location.pathname}
        noindex
      />
      <main className="section container text-center" style={{ padding: '6rem 1rem' }}>
        <h1>Page Not Found</h1>
        <p style={{ margin: '1rem 0 2rem' }}>
          Sorry, the page you are looking for does not exist or has moved.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">Go to Home</Link>
          <Link to="/courses" className="btn btn-outline">Browse Courses</Link>
        </div>
      </main>
    </>
  );
}
