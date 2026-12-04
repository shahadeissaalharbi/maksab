# Maksab – MVP Development & Execution

## Project Overview

Maksab is a B2B wholesale marketplace designed to connect suppliers with home-based businesses. The platform aims to simplify wholesale purchasing and help merchants manage their products and pricing.

## Stage 4: MVP Development & Execution

This stage focuses on developing the Minimum Viable Product (MVP), implementing the core features, testing the application, and preparing it for deployment.

### 1. Sprint Planning

The team organized development tasks into manageable sprints and assigned responsibilities based on each member's role.

Sprint tasks and progress were managed using Trello.

### 2. Execute Development Tasks

The team worked on implementing the core MVP features, including:

- User registration and login.
- Product listing and management.
- Shopping cart and order management.
- Smart Pricing Calculator.
- Supplier and merchant functionality.
- Payment gateway integration.
- Application database and API development.

Development was carried out using the technologies selected for the project.

### 3. Monitor Progress

The team monitored task progress and coordinated development activities through Trello and GitHub.

Issues and development-related problems were tracked through GitHub Issues.

### 4. Sprint Reviews & Retrospectives

The team reviewed development progress and discussed completed tasks, challenges, and improvements throughout the development process.

### 5. Testing & Quality Assurance

Backend automated tests were executed using Pytest to check the functionality and reliability of the application.

#### Backend Test Results

| Test Run | Command | Result |
|---|---|---|
| Full backend test suite | `py -m pytest -v` | 72 passed, 0 failed |
| Security tests | `py -m pytest tests/test_security.py -v` | 3 passed, 0 failed |

The full backend test suite completed with **72 passed tests** and **4 warnings**.

The security test suite completed with **3 passed tests** and **3 warnings**.

The warnings included a Flask-Limiter configuration notice indicating that in-memory storage was being used for rate-limit tracking. This did not cause the tests to fail. A persistent storage backend should be configured for production use.

Testing focused on:

- Checking the functionality of implemented backend features.
- Verifying API responses and backend behavior.
- Checking database-related operations.
- Testing security-related behavior.
- Identifying and tracking bugs.
#### Test Execution Screenshots

**Full Backend Test Suite**

![Backend Test Results](images/testing/pytest-results.png)

**Security Test Results**

![Security Test Results](images/testing/security-tests.png)
### 6. Deliverables

The main project deliverables and resources are available through the following links:

- **Project Management Board:** [Trello](https://trello.com/b/FJzmmLnG/%D9%85%D9%8E%D9%83%D9%92%D8%B3%D9%8E%D8%A8-maksab)
- **Source Code Repository:** [GitHub Repository](https://github.com/shahadeissaalharbi/maksab)
- **Bug Tracking:** [GitHub Issues](https://github.com/shahadeissaalharbi/maksab/issues)
- **Production Environment:** [Maksab Website](https://maksab.website/)

## Technologies Used

- React
- Python
- Flask
- PostgreSQL
- Docker
- Docker Compose
- Moyasar Payment Gateway
- TomTom Maps API

## Collaboration

The team collaborated through GitHub for source code management and Trello for task organization and progress tracking.

## Future Improvements

- Enhance the user experience.
- Improve application performance.
- Expand testing and quality assurance.
- Configure persistent storage for Flask-Limiter before production use.
- Add further features based on user feedback.

## Team Members

| Name | Role |
|---|---|
| Bayadir Aldossari | Team Lead |
| Reem Alanazi | System Architecture & API Specifications Lead |
| Shomukh Aldosari | Lead Frontend Engineer |
| Shahad Alharbi | Lead Backend Engineer |
