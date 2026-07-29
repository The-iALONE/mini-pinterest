# Mini Pinterest
A Pinterest-inspired full-stack web application built with Next.js 14 that allows users to share images, manage posts, and interact with a modern image-sharing platform.
This project was created as a professional practice project to demonstrate full-stack development skills using Next.js, SQL Server, authentication systems, and cloud object storage.
## Project Goals
The main goals of this project were:
Learning and applying Next.js App Router
Building a complete full-stack application
Implementing authentication and authorization
Working with SQL Server in a web application
Learning cloud file storage concepts
Implementing secure image upload workflows
Building admin and user dashboards
## Features

- **Authentication & User Management:**
  - User authentication with NextAuth.js
  - Username and password login system
  - JWT-based authentication
  - User registration
  - Change password functionality
  - User profile and settings management

- **Post Management:**
  - Create posts with images
  - View post details
  - Edit posts
  - Delete posts
  - Manage user-created content

- **Image Upload System:**
  - Upload images using Presigned URL
  - Store files in ArvanCloud Object Storage
  - Integration with AWS SDK v3

- **User Dashboard:**
  - View personal posts
  - Create posts with images
  - Edit posts
  - Delete posts
  - Manage account settings
  - Manage user-related information

-  **Admin Dashboard:**
  - Manage users
  - Manage posts
  - Search and filter management data
  - Administrative controls

- **UI & Experience:**
  - Responsive design
  - Modern UI with Tailwind CSS
  - Form handling and validation with server actions
## Project Structure

```
app/
│
├── _components/
│
├── _lib/
│
├── (main)/
│   ├── admin/
│   │   └── dashboard/
│   │
│   ├── dashboard/
│   │
│   └── post/
│       └── [id]/
│
├── api/
│   ├── admin/
│   │   ├── posts/
│   │   └── users/
│   │
│   ├── auth/
│   │   └── [...nextauth]/
│   │
│   ├── posts/
│   │
│   ├── register/
│   │
│   ├── upload/
│   │
│   ├── user/
│   │   ├── change-password/
│   │   └── settings/
│   │
│   └── users/
│       └── [id]/
│
├── login/
│
├── register/
│
├── dashboard-selection/
│
├── layout.js
├── not-found.js
└── page.js
```
## Technologies

**Frontend:** React, Next.js 14 (App Router) JavaScript, TailwindCSS

**Backend:** Next.js API Routes, Server-side logic with Next.js

**Database:** Microsoft SQL Server, Direct database connection, Manual SQL queries

**Authentication & Validation:** NextAuth.js, JWT Strategy, Server actions

**File Storage:** ArvanCloud Object Storage, AWS SDK v3, Presigned URL upload flow



## ⚠️ Project Status & Note






Mini Pinterest is a practice project inspired by the idea and user experience of Pinterest.

This project was developed during an internet outage period, with the main goal of practicing and improving full-stack development skills using Next.js, SQL Server, authentication, and cloud storage concepts.

The purpose of this project was not to create a complete production-ready Pinterest clone, but rather to explore and implement important concepts in a real-world style application.


Some features that exist in platforms like Pinterest, such as:
- Like system
- Advanced recommendation features
- Social interactions
- Additional user engagement features

were considered but not implemented, because the primary learning objectives of the project were focused on core full-stack concepts.

After internet access was restored, the development of this project was stopped in order to continue working on other learning goals and projects.

This project is published as a portfolio project and represents a learning journey and a practical demonstration of building a full-stack application with modern web technologies.

**The application requires:**
- SQL Server database configuration
- Environment variables
- ArvanCloud Object Storage credentials

**Because of external dependencies, a public live demo is not currently available.**
