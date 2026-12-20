import React from 'react';
import { Briefcase } from 'lucide-react';

const WorkExperience = () => {
  const experiences = [
    {
      title: 'Intern – 4D Gaussian Splatting for Real-Time Avatar Call',
      company: 'InterDigital, Immersive Video Lab',
      period: 'March 1, 2027 – August 27, 2027',
      location: 'Rennes, France',
      description: 'I’ll help build a real-time avatar pipeline that combines a parametric face model, neural refinement, and 4D Gaussian Splatting to animate facial expressions. I’ll explore how multi-view capture and visibility-aware training can reduce artifacts in areas that cameras struggle to see, especially the mouth and hair. I’ll evaluate the results on recorded sequences and live facial animation.',
      titleLink: 'https://www.interdigital.com/',
      companyLink: 'https://www.interdigital.com/',
    },
    {
      title: 'Computer Vision Intern',
      company: 'Valesys Digital Architects · Internship',
      period: 'Jun. 2026 – Sep. 2026',
      location: 'Madrid, Spain',
      description: 'Developed NITID, an open-source computer vision ecosystem built around D-FINE object detectors, with model wrappers, training and evaluation tools, and model export for deployment. Built NITID Studio, macOS software for local batch object detection in images and videos using D-FINE inference. Developed the NITID website and CVLabs so users can try computer vision models and tasks in the browser.',
      titleLink: 'https://valesys.io/',
      companyLink: 'https://valesys.io/',
      projectLinks: [
        { label: 'Project website', url: 'https://nitid-website.nitid-vaelsys.workers.dev/' },
        { label: 'NITID on GitHub', url: 'https://github.com/shihabmuhtasim/nitid' },
      ],
    },
    {
      title: 'Adjunct Lecturer',
      company: 'Department of Computer Science Engineering, BRAC University',
      period: 'Feb. 2025 – June 2025',
      description: 'Teaching advanced and core courses such as Data Structures, OOP, OS, Microprocessors, and AI; taking 21 hours of lab each week and providing 6 hours of consultation; checking assignments; conducting exams; taking vivas; and invigilating exams.',
      link: 'https://cse.sds.bracu.ac.bd/faculty_profile/419/shihab_muhtasim'
    },
    {
      title: 'Teaching Assistant',
      company: 'Department of Computer Science Engineering, BRAC University',
      period: 'Sep. 2023 – Sep. 2024',
      description: 'Provided 12 hours of weekly consultation sessions to a class of 35 students, assisted with 3 hours of lab sessions each week for the Data Structures course, graded assignments, evaluated student progress, conducted viva assessments, and conducted final lab exams.',
      link: 'https://drive.google.com/file/d/1uaaux4i7AVnBjYPQUtIvWhVnqR3Rd7mr/view?usp=sharing'
    },
    {
      title: 'Head of Web Development',
      company: 'Institute of Young Talents (IYT)',
      period: 'Sep. 2023 – Oct. 2024',
      description: 'Led the web development team, guided several projects, recruited new members, and developed websites.',
      link: 'https://drive.google.com/file/d/1eHc4XYQyxhYFn33Dh1wAjq4xDZdLJKuX/view?usp=drive_link'
    },
    
  
  ];

  return (
    <section className="section bg-white rounded-lg shadow-md p-8 mb-8 transition-all duration-300 hover:shadow-lg animate-fadeIn">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <Briefcase className="w-6 h-6 mr-2 text-blue-600" />
        Work Experience
      </h2>
      <div className="space-y-6">
        {experiences.map((experience, index) => (
          <div key={index} className="relative pl-8 pb-6 border-l-2 border-gray-300 last:border-l-0 last:pb-0">
            <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-0"></div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
              <h3 className="font-bold text-gray-800">
                {experience.titleLink ? (
                  <a href={experience.titleLink} target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-blue-600">
                    {experience.title}
                  </a>
                ) : experience.title}
              </h3>
              <div className="flex flex-col sm:flex-row sm:justify-between mt-1">
                <p className="text-gray-600 font-medium">
                  {experience.companyLink ? (
                    <a href={experience.companyLink} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
                      {experience.company}
                    </a>
                  ) : experience.company}
                </p>
                <p className="text-gray-500 italic mt-1 sm:mt-0">{experience.period}</p>
              </div>
              {experience.location && <p className="mt-1 text-sm text-gray-500">{experience.location}</p>}
              <p className="mt-3 text-gray-700">{experience.description}</p>
              {experience.projectLinks && (
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {experience.projectLinks.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 transition-colors">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
              {experience.link && (
                <a 
                  href={experience.link} 
                  className="inline-block mt-2 text-blue-600 hover:text-blue-800 transition-colors"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {experience.title === 'Adjunct Lecturer' ? 'View University Profile' : 'View Certificate'}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
