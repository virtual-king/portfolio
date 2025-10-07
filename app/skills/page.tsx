
'use client';

import Card from '../../components/ui/Card';

export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        { name: "React", level: 95, icon: "ri-reactjs-line" },
        { name: "Next.js", level: 90, icon: "ri-nextjs-line" },
        { name: "TypeScript", level: 85, icon: "ri-javascript-line" },
        { name: "Tailwind CSS", level: 92, icon: "ri-css3-line" },
        { name: "Vue.js", level: 80, icon: "ri-vuejs-line" },
        { name: "HTML/CSS", level: 95, icon: "ri-html5-line" }
      ]
    },
    {
      category: "Backend Development",
      skills: [
        { name: "Node.js", level: 88, icon: "ri-nodejs-line" },
        { name: "Python", level: 85, icon: "ri-python-line" },
        { name: "Express.js", level: 90, icon: "ri-server-line" },
        { name: "PostgreSQL", level: 82, icon: "ri-database-line" },
        { name: "MongoDB", level: 88, icon: "ri-database-line" },
        { name: "GraphQL", level: 75, icon: "ri-code-line" }
      ]
    },
    {
      category: "Tools & Others",
      skills: [
        { name: "Git", level: 90, icon: "ri-git-branch-line" },
        { name: "Docker", level: 78, icon: "ri-container-line" },
        { name: "AWS", level: 70, icon: "ri-cloud-line" },
        { name: "Figma", level: 85, icon: "ri-palette-line" },
        { name: "Jest", level: 80, icon: "ri-test-tube-line" },
        { name: "Webpack", level: 75, icon: "ri-settings-line" }
      ]
    }
  ];

  const certifications = [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      year: "2023",
      image: "AWS certification badge, professional cloud certification, Amazon Web Services developer certificate, tech certification design, official AWS logo"
    },
    {
      name: "Google Cloud Professional",
      issuer: "Google Cloud",
      year: "2022",
      image: "Google Cloud certification badge, professional cloud certification, Google Cloud developer certificate, tech certification design, official Google logo"
    },
    {
      name: "React Developer Certification",
      issuer: "Meta",
      year: "2023",
      image: "React certification badge, frontend development certificate, Meta React developer certification, tech certification design, React logo"
    }
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Skills & Expertise</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="p-6">
              <h2 className="text-2xl font-semibold mb-6 text-center">{category.category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <i className={`${skill.icon} text-blue-600 dark:text-blue-400`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 overflow-hidden rounded-full">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7Bcert.image%7D&width=100&height=100&seq=cert-${index}&orientation=squarish`}
                    alt={cert.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2">{cert.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-1">{cert.issuer}</p>
                <p className="text-sm text-blue-600 dark:text-blue-400">{cert.year}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
