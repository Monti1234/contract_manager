# University Contract Manager

A comprehensive cloud-based SaaS platform for universities to manage student contracts, budgets, working hours, activities, payments, user access, and permissions.

## 🎯 Overview

This platform centralizes administrative, financial, and operational processes related to student employment and academic work, serving university administrators, department managers, students, and IT staff.

## 🚀 Features

### Core Functionality
- **Student Management**: Profiles, dossiers, document validation, contract lifecycle
- **Hours Tracking**: Provisional → Completed → Certified → Paid workflow
- **Budget Management**: Yearly budgets, quota tracking, activity plans
- **Payment Processing**: Advance payments, batch processing, ERP export
- **Role-Based Access Control**: Granular permissions for different user types
- **Multi-Tenant Architecture**: Support for multiple universities

### User Dashboards
- **Students**: Progress tracking, hours logging, payment history
- **HR Managers**: Dossier validation, contract management, user oversight
- **Department Managers/RAFs**: Budget allocation, hours certification, activity planning
- **Finance Officers**: Payment processing, budget monitoring, reporting

## 🏗️ Architecture

### Backend (Node.js/TypeScript)
- **API**: RESTful API with OpenAPI/Swagger documentation
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with refresh tokens
- **Security**: Helmet, CORS, rate limiting
- **File Upload**: Multer with type validation
- **Email**: Nodemailer for notifications

### Frontend (React/TypeScript)
- **UI Framework**: React with TypeScript
- **Styling**: Tailwind CSS with custom components
- **State Management**: Zustand for global state
- **API Client**: Axios with interceptors
- **Routing**: React Router with protected routes
- **Forms**: React Hook Form with validation

### Database Schema
- Multi-tenant architecture with proper data isolation
- Comprehensive relationships between users, students, contracts, hours, budgets, and payments
- Audit logging for compliance
- Support for document management and workflow states

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Quick Start

1. **Clone and setup**:
```bash
git clone <repository>
cd university-contract-manager
npm run install:all
```

2. **Environment setup**:
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration
```

3. **Start with Docker**:
```bash
docker-compose up -d
```

4. **Database setup**:
```bash
cd backend
npx prisma migrate dev
npm run db:seed
```

5. **Start development servers**:
```bash
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs
- **Database Studio**: http://localhost:5555 (run `npm run db:studio` in backend)

### Default Login Credentials
- **System Admin**: admin@localhost / admin123
- **HR Manager**: hr@localhost / hr123
- **Student**: student@localhost / student123

## 📊 User Roles & Permissions

### Student
- View/update personal profile and dossier
- Submit documents and track validation
- Log working hours
- View contracts and payment history

### HR Manager
- Validate student dossiers
- Create and manage contracts
- Approve/reject contract changes
- Manage user accounts
- Block/unblock students

### Department Manager / RAF
- Manage department budgets
- Create activity plans
- Certify student hours
- Monitor spending and allocations

### Finance Officer
- Process payments and advances
- Create payment batches
- Monitor budgets across departments
- Export payment data to ERP systems

### System Administrator
- Full system access
- Manage tenants and settings
- Configure integrations
- Access audit logs

## 🔗 Integrations

The platform supports integration with:
- **LDAP/SSO**: Centralized authentication
- **Student Information Systems**: Apogée, ADE
- **ERP Systems**: SAP, Oracle, custom APIs
- **Payroll Systems**: Export payment instructions

## 🧪 Testing

```bash
# Run all tests
npm run test

# Backend tests
npm run test:backend

# Frontend tests
npm run test:frontend
```

## 📦 Deployment

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables
See `backend/.env.example` for all required environment variables.

### Database Migrations
```bash
cd backend
npx prisma migrate deploy
```

## 📝 API Documentation

Full API documentation is available at `/api/docs` when running the server. The API follows RESTful conventions with:

- **Authentication**: Bearer token (JWT)
- **Pagination**: Query parameters for page, limit, sort
- **Filtering**: Resource-specific filter parameters
- **Error Handling**: Consistent error response format
- **File Upload**: Multipart form data support

## 🔒 Security Features

- **Multi-tenant data isolation**
- **Role-based access control (RBAC)**
- **JWT authentication with refresh tokens**
- **Rate limiting and request validation**
- **File upload restrictions and validation**
- **Audit logging for compliance**
- **Password hashing with bcrypt**

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please contact:
- Technical Issues: Create an issue in the repository
- Business Questions: Contact your system administrator
- Feature Requests: Submit via the feedback form in the application