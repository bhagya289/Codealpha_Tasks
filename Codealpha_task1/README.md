🛒 E-Commerce Store

A modern, secure, and responsive Full Stack E-Commerce Store developed using HTML, CSS, JavaScript, and Django. The application allows users to browse products, register/login, manage their shopping cart, place orders, and securely store user and product information in a database.

This project was developed as Task 1 for the CodeAlpha Full Stack Development Internship.

📌 Project Overview

The E-Commerce Store is a complete online shopping platform that provides users with a seamless shopping experience. It includes product browsing, authentication, shopping cart management, checkout, and order processing with a responsive and user-friendly interface.

✨ Features
👤 User Authentication
User Registration
User Login
User Logout
Secure Authentication
🛍️ Product Management
View Products
Product Categories
Product Details Page
Search Products
Filter Products
🛒 Shopping Cart
Add to Cart
Remove from Cart
Update Quantity
View Cart Items
💳 Checkout & Orders
Checkout Page
Order Summary
Order Processing
Order History
📱 Responsive UI
Desktop
Tablet
Mobile Friendly
🔒 Security
Authentication System
Protected Routes
Secure Database Storage
🛠️ Technologies Used
Frontend
HTML5
CSS3
JavaScript
Backend
Django
Python
Database
SQLite (Development)
MySQL/PostgreSQL (Optional)
📂 Project Structure
ecommerce-store/
│── manage.py
│── requirements.txt
│── README.md
│
├── ecommerce/
│
├── store/
│   ├── migrations/
│   ├── templates/
│   ├── static/
│   ├── models.py
│   ├── views.py
│   ├── urls.py
│   ├── forms.py
│   └── admin.py
│
├── media/
│
└── db.sqlite3
🚀 Installation
Clone the Repository
git clone https://github.com/your-username/ecommerce-store.git
Navigate to the Project
cd ecommerce-store
Create Virtual Environment
python -m venv venv
Activate Virtual Environment
Windows
venv\Scripts\activate
Linux / macOS
source venv/bin/activate
Install Dependencies
pip install -r requirements.txt
Apply Migrations
python manage.py migrate
Create Superuser
python manage.py createsuperuser
Run the Server
python manage.py runserver

Open:

http://127.0.0.1:8000/
📸 Screenshots

Add screenshots of:

Home Page
Product Listing
Product Details
Shopping Cart
Checkout Page
Login Page
Register Page
🎯 Learning Outcomes

This project helped me learn:

Django Framework
Authentication System
Database Models
CRUD Operations
Shopping Cart Implementation
Order Management
Responsive Web Design
HTML, CSS & JavaScript Integration
Backend Development
Full Stack Application Development
🌟 Future Enhancements
Payment Gateway Integration
Wishlist
Product Reviews & Ratings
Email Notifications
Admin Dashboard Analytics
Discount Coupons
Inventory Management
Product Recommendations
Multiple Payment Methods
Order Tracking
REST API Integration
👩‍💻 Author

Bhagyashree Devadiga

Computer Science Engineering Student
Full Stack Developer
Passionate about Web Development and Software Engineering
📄 License

This project was developed for educational purposes as part of the CodeAlpha Full Stack Development Internship.

You are free to use and modify this project for learning purposes.

🙏 Acknowledgements
CodeAlpha
Django Documentation
Python Community
HTML, CSS & JavaScript Documentation
📌 Internship Details

Internship: CodeAlpha Full Stack Development Internship
Task: Task 1 – E-Commerce Store
Frontend: HTML, CSS, JavaScript
Backend: Django
Database: SQLite
Status: ✅ Completed
python app.py