# EcoTrack

## Project Description

EcoTrack is a web-based environmental sustainability platform designed to help people understand waste management and develop better recycling habits.

The platform provides users with information about different types of waste, environmental resources, recycling activities, Eco Points, and reminders for sustainable activities. The goal is to make responsible waste management easier, more interactive, and accessible to users.

## Problem Being Solved

Improper waste disposal is an important environmental problem. Many people are not sure whether an item should be recycled, composted, treated as hazardous waste, or disposed of as electronic waste.

EcoTrack addresses this problem by providing a simple platform where users can:

- Identify and classify different waste items.
- Learn how different types of waste should be handled.
- Access environmental educational resources.
- Track their recycling activities.
- Create reminders for sustainable activities.
- Earn and monitor Eco Points.

## Project Objectives

The main objectives of EcoTrack are to:

1. Educate users about proper waste classification and disposal.
2. Encourage recycling and environmentally responsible habits.
3. Provide easy access to sustainability information.
4. Allow users to track their recycling activities.
5. Encourage users to maintain sustainable habits through reminders and Eco Points.
6. Provide a simple, responsive, and user-friendly interface.

## Key Features

### 1. Home Page
The Home Page introduces EcoTrack and explains its purpose. It provides navigation to the main sections of the platform.

### 2. Explore & Classify Waste
Users can explore different waste items and identify the appropriate waste category.

The available categories include:

- Recyclable
- Compostable
- Hazardous
- E-waste

Users can also search for waste items and filter the displayed information by category.

### 3. Eco Resources
The Eco Resources page provides users with useful environmental information, guides, reports, tips, and educational materials related to sustainability.

Users can search through the available resources to find relevant information.

### 4. Newsletter Subscription
Users can enter their email address and subscribe to receive EcoTrack updates.

The subscription form also validates the email input before accepting a subscription.

### 5. My EcoTrack Dashboard
The My EcoTrack dashboard allows users to monitor their sustainability activities.

It displays:

- Number of items recycled
- Eco Points
- Upcoming reminders

### 6. Reminder System
Users can create personal reminders for sustainable activities.

A reminder can contain:

- Reminder title
- Date
- Specific time

The system supports different times, including minutes such as:

- 10:30 AM
- 12:45 PM
- 2:15 PM

Reminders are stored in the browser using LocalStorage so they remain available when the user returns to the website on the same browser.

### 7. Eco Points
Eco Points are displayed on the My EcoTrack dashboard to encourage users to participate in sustainable activities.

The points are stored locally in the browser as part of the current project prototype.

### 8. Login
EcoTrack includes a login interface where users can enter their account information.

The current login feature is implemented as a frontend prototype and uses browser LocalStorage rather than a server-based authentication system.

### 9. Responsive Design
The website is designed to adapt to different screen sizes, allowing users to access the platform on desktop and smaller devices.

## Technologies Used

### Frontend
- HTML5 – Used to create the structure of the web pages.
- Tailwind CSS – Used to design and style the user interface.
- JavaScript – Used to add interactivity and functionality.

### Browser Features
- LocalStorage API – Used to store prototype data such as reminders, Eco Points, subscriptions, and login information.

### Development Tools
- Visual Studio Code
- Git
- GitHub
- GitHub Pages
- Live Server

### Other Resources
- Google Material Symbols – Used for interface icons.

## Project Structure

The project is organized into different folders to make the code easier to manage.

```text
EcoTrack/
│
├── Assets/
│   └── Images/
│
├── Pages/
│   ├── explore-waste.html
│   ├── eco-resources.html
│   ├── my-eco-track.html
│   └── login.html
│
├── scripts/
│   ├── navbar.js
│   ├── home.js
│   ├── explore-waste.js
│   ├── eco-resources.js
│   ├── my-eco-track.js
│   └── login.js
│
├── src/
│   ├── input.css
│   └── output.css
│
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
└── postcss.config.js

How to Run the Project
Step 1: Clone the Repository
git clone https://github.com/skye8-tech/EcoTrack-2026.git
Step 2: Open the Project

Open the downloaded EcoTrack-2026 folder in Visual Studio Code.

Step 3: Install Dependencies

Open the terminal in Visual Studio Code and run:

npm install
Step 4: Start Tailwind CSS

Run:

npx tailwindcss -i ./src/input.css -o ./src/output.css --watch

Step 5: Run the Website

Open index.html using the VS Code Live Server extension.

Live Website

The completed EcoTrack project is hosted on GitHub Pages.

Live Website:

https://skye8-tech.github.io/EcoTrack-2026/

GitHub Repository

Source Code:

https://github.com/skye8-tech/EcoTrack-2026/

Data Storage

The current version of EcoTrack is a frontend prototype.

The project uses the browser's LocalStorage to store information such as:

Reminders
Eco Points
Recycling statistics
Newsletter subscriptions
Login information

This means the information is stored locally in the user's browser rather than in an online database.

Limitations

The current version has some limitations:

It does not have a backend server.
User authentication is currently a frontend prototype.
User data is stored locally rather than in a central database.
Reminder notifications are currently represented within the website.
The available waste and environmental information is based on the project's predefined content.
Future Improvements

Future versions of EcoTrack could include:

A secure backend authentication system.
A real database for storing user accounts and activities.
Email and push notifications for reminders.
Real recycling collection locations.
Integration with waste management organizations.
More detailed recycling statistics.
User profiles and personalized sustainability goals.
A community section for sharing environmental activities.
Marketing and Revenue Strategy

EcoTrack could generate income through:

Partnerships with recycling and waste management organizations.
Sponsored environmental campaigns.
Partnerships with environmentally friendly brands.
Premium sustainability tracking features.
Environmental education programs for schools and organizations.
Advertising from verified eco-friendly businesses.

These strategies would allow EcoTrack to remain useful to users while creating opportunities for sustainable business growth.

Conclusion

EcoTrack is designed to make waste management and sustainable living easier for users. By combining waste classification, environmental education, recycling tracking, Eco Points, and reminders in one platform, EcoTrack encourages users to make more responsible environmental choices.

The current project provides a functional frontend prototype that can be expanded in the future with a backend, database, secure authentication, and real-time notifications.

