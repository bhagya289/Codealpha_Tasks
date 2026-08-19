# ConnectSphere - Production-Ready Full Stack Social Media Platform

ConnectSphere is a full-featured, scalable social media web application built with **Django 5.2 (Python)** on the backend and **HTML5, CSS3, JavaScript (ES6+), and Bootstrap 5** on the frontend. It brings together the interactive engagement of Instagram and Facebook into a sleek, responsive design.

---

## 🌟 Key Features

1. **Authentication & User Management**
   - User Registration, Secure Login & Logout
   - Email verification token logic & Password Reset workflow
   - Change Password & Remember Me session extension

2. **User Profiles & Privacy**
   - Avatar & Cover photo upload with fallback placeholders
   - Bio, location, website, skills, education badges
   - Followers & Following counts with online status indicator
   - Profile Privacy Settings (Public vs. Private profiles)

3. **Home Feed & Posts**
   - Tabbed Feed filters (Personalized Following, Latest, and Trending)
   - Rich multi-media posts (Multiple images carousel & Video playback)
   - Hashtags (`#tag`) & Mentions (`@username`) parsing into clickable links
   - Pin posts to profile & Draft posts support
   - Bookmark / Saved posts collection

4. **Reactions & Nested Discussions**
   - 6 Multi-type reactions: 👍 Like, ❤️ Love, 😆 Haha, 😲 Wow, 😢 Sad, 😡 Angry
   - 2-Level nested comment replies
   - Comment Liking with real-time counter updates

5. **24-Hour Stories**
   - Photo & Video stories with auto 24h expiration
   - Instagram-style story viewer modal with automated progress bar
   - Interactive story view recorder & quick story reply to DM

6. **Direct Messenger**
   - 1-to-1 real-time direct messaging with HTTP polling + WebSockets support
   - Image attachment & Emoji support in chat
   - Unread message counters and seen status

7. **Search Engine**
   - Global search across Users, Posts, and Hashtags
   - Live autocomplete search dropdown in header navbar

8. **Real-time Notifications**
   - Instant notification triggers for Likes, Comments, Follows, and Mentions
   - Top navbar badge indicator & Mark All Read action

9. **Admin Moderation Dashboard**
   - Platform analytics (Total users, posts, comments, reactions)
   - User Ban & Unban account management
   - Flagged content report review queue & content deletion controls

10. **REST API Endpoints**
    - Django REST Framework (DRF) serializers & routers under `/api/v1/`

---

## 🏗️ Architecture & Project Structure

```
connectsphere/
├── manage.py
├── requirements.txt
├── README.md
├── .gitignore
├── connectsphere/          # Core Configuration
│   ├── settings.py         # App settings & PostgreSQL/SQLite configuration
│   ├── urls.py             # Root URL router
│   ├── asgi.py             # Channels / WebSockets setup
│   └── wsgi.py
├── static/                 # CSS & Modular JavaScript
│   ├── css/style.css       # Dark/Light mode theme system & glassmorphism design
│   └── js/
│       ├── main.js         # Theme toggle, live search autocomplete, CSRF helpers
│       ├── feed.js         # Post creation, multi-reactions, pin/save delegates
│       ├── comments.js     # Nested reply accordions & comment likes
│       ├── chat.js         # Messenger live polling engine & image attachments
│       └── stories.js      # Story player modal with progress bar
├── templates/              # HTML5 Bootstrap 5 Templates
│   ├── base.html           # Master layout with modals & notifications
│   ├── components/         # Navbar, Sidebar, Story Bar, Post Cards
│   ├── core/               # Landing, Feed, Saved Posts, Dashboard
│   ├── accounts/           # Auth views (Login, Register, Reset)
│   ├── profiles/           # Profile detail & edit views
│   ├── posts/              # Post details & edit forms
│   ├── chat/               # Messenger UI & Inbox
│   └── search/             # Global search results page
└── apps/
    ├── accounts/           # Custom User Model & Auth
    ├── profiles/           # Profile & Active User Middleware
    ├── posts/              # Post, Media, Hashtag & SavedPost models
    ├── comments/           # Nested Comments & CommentLikes
    ├── reactions/          # Multi-type Reaction model
    ├── followers/          # Follow system & Mutuals calculation
    ├── chat/               # Message model & Chat APIs
    ├── stories/            # Story & StoryView models
    ├── notifications/      # Notification model & Context Processor
    ├── search/             # Unified Search Views
    ├── core/               # Report model, Admin Dashboard & Feed views
    └── api/                # DRF REST API ViewSets & Serializers
```

---

## 🛠️ Quick Setup & Installation

### 1. Prerequisite
Ensure Python 3.10+ is installed on your machine.

### 2. Navigate to directory
```bash
cd connectsphere
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Apply Database Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Seed Demo Data
To populate the database with demo users (`admin_user`, `john_doe`, `sarah_connor`, etc.), sample posts, multi-type reactions, stories, and chat messages:
```bash
python manage.py seed_data
```

> **Demo Accounts (Password: `password123`)**:
> - Admin Account: `admin_user` (Access to Admin Moderation Dashboard at `/dashboard/`)
> - Regular Users: `john_doe`, `sarah_connor`, `alex_dev`, `emily_design`

### 6. Run Development Server
```bash
python manage.py runserver
```

Open your browser and navigate to **`http://127.0.0.1:8000/`**.

---

## 🗄️ Database Configuration (SQLite & PostgreSQL-Ready)

By default, the application runs on **SQLite** for instant development without external setup. To run with **PostgreSQL**, simply set the `DATABASE_URL` environment variable:

```bash
export DATABASE_URL="postgres://user:password@localhost:5432/connectsphere_db"
```

---

## 📄 License & Placement Submission Notice

This project has been built following production-grade MVC/MVT architecture, clean code standards, secure ORM queries, CSRF & XSS protection, and modern responsive UI guidelines. Suitable for academic submission, internship evaluation, and portfolio showcase.
#username:admin_user
#password:password123
##dir
##pip install -r requirements.txt
python manage.py runserver
python manage.py runserver