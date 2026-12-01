# TaskMaster Backend API – Project Reflection

**Author:** Darshita Vaghela

## 1. What did you learn from this project?

Through this project, I learned how to build a RESTful API using Node.js, Express, MongoDB, and Mongoose. I practiced creating models, connecting related collections, and implementing CRUD operations.

I also learned how to register and authenticate users using bcrypt and JSON Web Tokens (JWT).

## 2. What was the most challenging part?

One of the challenging parts was understanding the relationships between users, projects, and tasks.

I needed to make sure that each project belonged to the correct user and that tasks were connected to their parent projects. Implementing ownership checks helped me understand how to protect user data.

## 3. How did you handle authentication and security?

I used bcrypt to hash passwords before saving them in the database. During login, I compared the submitted password with the stored hashed password.

I also implemented JWT authentication middleware to protect private routes. The middleware verifies the token and identifies the logged-in user.

## 4. How did you prevent users from accessing other users' data?

I checked the ownership of projects before allowing users to view, update, or delete them.

For tasks, I checked the owner of the parent project before allowing access or changes. This helped prevent users from accessing other users' information.

## 5. What would you improve in the future?

In the future, I would like to add more features, such as:

- Pagination for projects and tasks.
- Better input validation and error handling.
- Task due dates and priority levels.
- Filtering tasks by status.
- Automated API testing.

## 6. What was your biggest takeaway?

My biggest takeaway was understanding how different parts of a backend application work together. I gained practical experience with database relationships, authentication, authorization, and REST API development.

This project helped me become more comfortable building backend applications and understanding how to protect user data.