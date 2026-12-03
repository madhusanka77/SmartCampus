# SmartCampus 🎓

## 🌐 Live Website

[Visit Live Website](https://smart-campus-psi-two.vercel.app/)

### 📄 Overview

This campus management platform streamlines the process of accessing academic resources and managing university facilities. The application features a dual-interface system with separate functionalities for students and administrators, ensuring smooth workflow management from user registration to resource downloading and hall booking.

### ✨ Key Features

**Student Portal**

* **Resource Access** - Easy-to-use interface for browsing and downloading past papers, lecture notes, and tutorials
* **Hall Booking** - Real-time availability checking and reservation system for lecture halls and study spaces
* **Email Notifications** - Automated custom email updates for account verification and registration confirmations
* **Profile Management** - Convenient access to update personal information and user avatars through the dashboard

**Admin Panel**

* **Resource Management** - Centralized dashboard for uploading and categorizing new academic materials
* **User Authentication** - Oversee secure access levels and manage student verification statuses
* **System Monitoring** - Track available study spaces and manage uploaded content distribution

### 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Frontend:** React.js, HTML, CSS, JavaScript
* **Database:** MongoDB (NoSQL)
* **Authentication:** JSON Web Tokens (JWT) & Bcrypt

### 🔒 Security Features

* Enhanced database schema with secure user credential storage (Password Hashing)
* Protected user authentication and authorization via JWT verification
* Secure email verification workflow to prevent unauthorized account creation
* Data validation and route protection for admin-only functionalities

### 🗄️ Database Architecture

The application utilizes a well-structured MongoDB schema featuring:

* User management collections with encrypted credentials and role-based access
* Academic resource tracking and categorization management
* Verification token management for secure email confirmations

### 🚀 Workflow

1. **User Registration/Login** - Secure account creation and authentication via email verification
2. **Dashboard Access** - Students access the main portal to select required academic services
3. **Resource Browsing** - Users search and filter through available past papers and notes
4. **Download & View** - Direct access to download necessary study materials
5. **Hall Reservation** - Students check availability and book halls for upcoming study sessions
6. **Admin Uploads** - Administrators upload new content directly to the shared repository

### 💡 Future Enhancements

* Real-time chat support between students and administrators
* File upload functionality for students to submit assignments
* Progress tracking with status updates for coursework
* Rating and review system for uploaded lecture materials
* Mobile application development for Android/iOS

### ✉️ Contact

For queries or support regarding this project, please reach out through the live application's contact email or via GitHub issues.
