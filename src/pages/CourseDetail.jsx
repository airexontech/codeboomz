import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import CourseDetailPage from '../components/CourseDetailPage';
import Seo, { SITE_URL, breadcrumb } from '../components/Seo';
import { getCourseBySlug } from '../data/coursesData';
import { FDE_SLUG } from '../data/fde';
import { COURSE_SEO } from '../data/seo';
import FdeCourse from './FdeCourse';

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
          title="Course Not Found | CodeBoomz"
          description="The course you are looking for could not be found. Browse all CodeBoomz programs."
          path={location.pathname}
          noindex
        />
        <CourseDetailPage courseData={null} />
      </>
    );
  }

  if (courseData.slug === FDE_SLUG) return <FdeCourse />;

  const path = `/courses/${courseData.slug}`;
  const seo = COURSE_SEO[courseData.slug] || {};
  const description = seo.description || truncate(courseData.description || courseData.subtitle);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [{
    '@type': 'Course',
    name: courseData.title,
    description,
    url: `${SITE_URL}${path}`,
    ...(courseData.coverImage && courseData.coverImage.startsWith('/')
      ? { image: `${SITE_URL}${courseData.coverImage}` }
      : {}),
    provider: {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'CodeBoomz',
      url: SITE_URL,
    },
    }, breadcrumb([['Courses', '/courses'], [courseData.title, path]])],
  };

  return (
    <>
      <Seo
        title={seo.title || `${courseData.title} Course | CodeBoomz`}
        description={description}
        path={path}
        jsonLd={jsonLd}
      />
      <CourseDetailPage courseData={courseData} />
    </>
  );
}
