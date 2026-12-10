import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import CourseDetailPage from '../components/CourseDetailPage';
import Seo, { SITE_URL } from '../components/Seo';
import { getCourseBySlug } from '../data/coursesData';

function truncate(text, max = 160) {
  if (!text || text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

export default function CourseDetail({ courseSlug }) {
  const { slug: paramSlug } = useParams();
  const location = useLocation();

  // Determine slug from prop, param, or pathname
  const activeSlug =
    courseSlug ||
    paramSlug ||
    location.pathname.replace(/^\/courses\//, '').replace(/\/$/, '');

  const courseData = getCourseBySlug(activeSlug);

  if (!courseData) {
    return (
      <>
        <Seo
          title="Course Not Found | Code Boomz"
          description="The course you are looking for could not be found. Browse all Code Boomz programs."
          path={location.pathname}
          noindex
        />
        <CourseDetailPage courseData={null} />
      </>
    );
  }

  const path = `/courses/${courseData.slug}`;
  const description = truncate(courseData.description || courseData.subtitle);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: courseData.title,
    description,
    url: `${SITE_URL}${path}`,
    ...(courseData.coverImage && courseData.coverImage.startsWith('/')
      ? { image: `${SITE_URL}${courseData.coverImage}` }
      : {}),
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Code Boomz',
      url: SITE_URL,
    },
  };

  return (
    <>
      <Seo
        title={`${courseData.title} Course | Code Boomz`}
        description={description}
        path={path}
        jsonLd={jsonLd}
      />
      <CourseDetailPage courseData={courseData} />
    </>
  );
}
