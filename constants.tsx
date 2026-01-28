
import React from 'react';
import {
  Code2,
  Layout,
  Database,
  Server,
  Terminal,
  Figma,
  Github,
  Cpu,
  Globe,
  Layers
} from 'lucide-react';
import { Project, SkillGroup } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Redux Blog App With Dashboard',
    shortDescription: 'A modern blogging platform frontend built with React, Redux Toolkit, and TypeScript, focused on scalable state management, clean routing, and a dashboard-driven SaaS UI architecture.',
    fullDescription: 'A modern, scalable blogging platform frontend built with React, Redux Toolkit, and TypeScript. The application focuses on predictable state management, type-safe architecture, and clean, modular routing. It features a dashboard-driven SaaS UI with reusable components, role-based views, and optimized data flow for handling posts, users, and UI state efficiently. The project is designed with real-world production patterns in mind, emphasizing maintainability,performance, and future backend integration.',
    problem: 'Traditional blogging frontends often lack scalable state management and clean architecture, making them difficult to maintain as features grow. This project addresses the need for a modern, type-safe React frontend with predictable state handling and a dashboard-based UI that supports future scalability and backend integration.',
    solution: 'The project implements a modern blogging platform frontend using React, Redux Toolkit, and TypeScript, providing predictable state management, clean routing, and a scalable dashboard-driven UI architecture designed for maintainability and future backend integration.',
    features: [
      'Proper State Management',
      'Well Designed User Interface',
      'Moduler Code Structure',
      'Fully Functional'
    ],
    techStack: ['React', 'TypeScript', 'Redux', 'Redux-Toolkit', 'TailwindCSS'],
    thumbnail: "https://res.cloudinary.com/dxksvbeyn/image/upload/v1769614886/project1_vbx4g1.png",
    liveLink: 'https://spontaneous-tulumba-a67618.netlify.app/',
    githubLink: 'https://github.com/fatinishraqprapya25/Blogging-App-Redux'
  },
  {
    id: '2',
    name: 'ShopEase',
    shortDescription: 'ShopEase is a sleek e-commerce platform built with Next.js and Prisma, allowing easy product management and a smooth shopping experience with features like product listings, updates, and deletions.',
    fullDescription: 'ShopEase is a modern, full-stack e-commerce platform built with Next.js and Prisma, designed to deliver a fast, secure, and user-friendly online shopping experience. The application focuses on efficient product management and smooth customer interactions, enabling administrators to easily create, update, and delete products while maintaining real-time data consistency through a robust database layer.The platform features a clean and responsive UI, optimized for performance and scalability. With server-side rendering and API routes powered by Next.js, ShopEase ensures quick page loads and seamless navigation. Prisma acts as the ORM, simplifying database operations and ensuring type safety across the application.',
    problem: 'Many small and medium-sized businesses struggle to manage their online product catalogs efficiently while providing customers with a fast and smooth shopping experience. Traditional e-commerce solutions are often complex, slow to customize, or require significant technical expertise, making it difficult for businesses to quickly add, update, or remove products as their inventory changes.',
    solution: 'To address the challenges of inefficient product management and poor user experience, ShopEase was developed as a modern, full-stack e-commerce platform using Next.js and Prisma.The application leverages Next.js for server - side rendering and API routes, ensuring fast page loads, improved SEO, and smooth navigation across the platform.This approach significantly enhances performance and provides a consistent experience on both desktop and mobile devices.For backend data management, Prisma is used as the ORM to handle all database operations with strong type safety and clean query abstraction.This allows administrators to easily create, update, and delete products while maintaining data accuracy and reducing the risk of runtime errors.',
    features: [
      'Both Client & Server Side Rendering',
      'Products Filtering & Paginition',
      'Search engine optimization (SEO) built-in',
      'Responsive design for mobile-first commerce'
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'SQL', 'Prisma', 'Postgres'],
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCou9VuyIKrb6NcZnVWY4aVHgOZzHtBl74GQ&s',
    liveLink: 'nextEcommerce.vercel.app/v1',
    githubLink: 'https://github.com/fatinishraqprapya25/Ecommerce-Front-End'
  },
  {
    id: '3',
    name: 'DESH Scholars',
    shortDescription: 'Desh Scholars is an educational platform designed to organize and deliver structured learning content, practice tests, and study resources for students through a clean, user- friendly interface',
    fullDescription: 'Desh Scholars is a comprehensive educational platform built to help students access, organize, and engage with structured learning content in an efficient and user-friendly way. The platform centralizes educational resources, practice tests, and study materials, allowing students to learn at their own pace through a clean, intuitive interface. Desh Scholars focuses on clarity, accessibility, and performance, ensuring that learners can easily navigate subjects, chapters, and topics without feeling overwhelmed.Practice tests and structured resources are designed to reinforce learning, track progress, and improve exam readiness.',
    problem: 'Students often face challenges accessing well-organized and reliable educational resources that cover their curriculum comprehensively. Many existing platforms lack a clear structure, making it difficult for learners to find relevant study materials, practice tests, and resources tailored to their academic needs. This results in fragmented learning experiences, confusion, and reduced study efficiency.',
    solution: 'To tackle the challenges of disorganized learning resources and ineffective study tools, Desh Scholars was developed as a streamlined educational platform that organizes and delivers structured content, practice tests, and study materials in one place. The platform features a clean and intuitive user interface designed to make navigation simple and efficient, allowing students to easily browse subjects, chapters, and topics.Structured content ensures that learning is progressive and aligned with academic curricula.',
    features: [
      'Clean & Moduler Code Structure',
      'Fully Functional',
      'Followed Dry Principle',
      'Proper Admin Dashboard'
    ],
    techStack: ['React', 'Node', 'Express', 'MongoDB', 'Mongoose', 'TailwindCSS'],
    thumbnail: 'https://res.cloudinary.com/dxksvbeyn/image/upload/v1769614886/project1_vbx4g1.png',
    liveLink: 'https://stately-gelato-d64453.netlify.app/',
    githubLink: 'https://github.com/fatinishraqprapya25/Desh-Scholars-Back-End'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: 'Layout' },
      { name: 'TypeScript', icon: 'Code2' },
      { name: 'Tailwind CSS', icon: 'Layers' },
      { name: 'Next.js', icon: 'Globe' },
      { name: 'Redux', icon: 'Layout' },
      { name: 'Framer Motion', icon: 'Cpu' }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'Server' },
      { name: 'Express', icon: 'Terminal' },
      { name: 'PostgreSQL', icon: 'Database' },
      { name: 'MongoDB', icon: 'Database' },
      { name: 'Mongoose', icon: 'Globe' },
      { name: 'Prisma', icon: 'Database' },
    ]
  },
  {
    category: 'Tools & DevOps',
    skills: [
      { name: 'Git/GitHub', icon: 'Github' },
      { name: 'VsCode', icon: 'Cpu' },
      { name: 'Figma', icon: 'Figma' },
      { name: 'Adobe XD', icon: 'Globe' },
      { name: 'Photoshop', icon: 'Terminal' }
    ]
  }
];
