'use client';

import { useState } from 'react';
import { PEOPLE } from './data';

export default function Projects() {
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  const toggleExpanded = (personId: string) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      
      // If clicking on the same card, toggle it
      if (newSet.has(personId)) {
        newSet.delete(personId);
      } else {
        // If clicking on a different card, close all others and open this one
        newSet.clear();
        newSet.add(personId);
      }
      
      return newSet;
    });
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            People I've Worked With
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Professional collaborations that have shaped my journey in digital marketing and brand development
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PEOPLE.map((person) => {
            const isExpanded = expandedCards.has(person.id);
            
            return (
              <div
                key={person.id}
                className="relative bg-gray-50 dark:bg-gray-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => toggleExpanded(person.id)}
              >
                {/* Front Side - Person Card */}
                <div className={`transition-all duration-500 ${isExpanded ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                  {/* Image Section */}
                  <div className="h-64 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-white/20 flex items-center justify-center">
                          <span className="text-2xl font-bold">
                            {person.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                        <p className="text-sm font-medium">{person.name}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Info Section */}
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {person.name}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                      {person.role}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {person.company}
                    </p>
                    
                    {/* Click indicator */}
                    <div className="flex items-center justify-center text-gray-400 dark:text-gray-500">
                      <span className="text-xs">Click to see our work together</span>
                      <i className="ri-arrow-down-line ml-1"></i>
                    </div>
                  </div>
                </div>

                {/* Back Side - Work Details (Slides up from bottom) */}
                <div className={`absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-500 ${isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                  <div className="h-full p-6 overflow-y-auto">
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {person.workDetails.title}
                      </h3>
                      <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
                        {person.workDetails.duration}
                      </p>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                        {person.workDetails.description}
                      </p>
                    </div>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {person.workDetails.achievements.map((achievement, index) => (
                          <li key={index} className="text-xs text-gray-600 dark:text-gray-400 flex items-start">
                            <i className="ri-check-line text-green-500 mr-2 mt-0.5 flex-shrink-0"></i>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Skills Applied:
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {person.workDetails.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Close indicator */}
                    <div className="flex items-center justify-center text-gray-400 dark:text-gray-500">
                      <i className="ri-arrow-up-line mr-1"></i>
                      <span className="text-xs">Click to see profile</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="text-center mt-16">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Click on any card to reveal our collaboration details
          </p>
        </div>
      </div>
    </div>
  );
}