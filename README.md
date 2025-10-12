# BookBridge - A Community Book-Sharing App

This is a Next.js application built with Firebase Studio that allows users to lend, borrow, and sell books within a community. It features AI-powered security deposit calculation, user profiles, book clubs, and more.

## Getting Started

To get the application running on your local machine, follow these steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### 1. Install Dependencies

First, open your terminal, navigate to the project directory, and install the required npm packages:

```bash
npm install
```

### 2. Run the Application

With the dependencies installed, you can now run both the AI server and the Next.js application together with a single command:

```bash
npm run start:all
```

This will start both the Genkit AI server and the Next.js development server. The application should now be running and accessible at [http://localhost:9002](http://localhost:9002).

## Key Features

- **Book Lending & Borrowing**: Share your books with the community or find your next read.
- **AI-Powered Security Deposits**: A smart system calculates fair security deposits for borrowed books.
- **Community Profiles**: Connect with other book lovers.
- **Book Clubs**: Join discussions and read along with others.
- **Admin Dispute Resolution**: A dedicated section for administrators to handle user disputes.
