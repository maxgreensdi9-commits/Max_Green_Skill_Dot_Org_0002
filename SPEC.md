# System Specification Document

## /sp.constitution - Engineering Principles

### Core Principles
1. **Clean Code**
   - Write self-documenting code
   - Follow PEP 8 (Python) and Airbnb style guide (JavaScript)
   - Use meaningful variable and function names
   - Keep functions small and focused

2. **Separation of Concerns**
   - Frontend: UI/UX only
   - Django Backend: Business logic, data management
   - Node.js Services: Third-party integrations, ETL
   - Database: Data persistence

3. **Security First**
   - Never expose API keys
   - Use environment variables
   - Implement OAuth 2.0 properly
   - Validate all inputs
   - Use HTTPS in production
   - Implement rate limiting

4. **Scalability**
   - Design for horizontal scaling
   - Use caching (Redis)
   - Implement async operations
   - Queue long-running tasks

5. **Developer Experience**
   - Comprehensive documentation
   - Clear error messages
   - Consistent API design
   - Type safety (TypeScript, Python type hints)

6. **API-First Mindset**
   - Design APIs before implementation
   - Use RESTful conventions
   - Version APIs
   - Document with OpenAPI/Swagger

---

## /sp.clarify - Assumptions & Constraints

### Developer Profile
- **Level**: Junior/Intern (0-3 years experience)
- **Goal**: Learn production patterns while building real features
- **Skills**: Basic Python, JavaScript, React knowledge

### Technology Stack

#### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context + Hooks
- **HTTP Client**: Axios

#### Backend (Django)
- **Version**: Django 5.0
- **API**: Django REST Framework
- **Database**: PostgreSQL 14+
- **Cache**: Redis
- **Auth**: JWT + OAuth 2.0

#### Backend Services (Node.js)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: JavaScript (ES6+)
- **Scheduler**: node-cron

### Third-Party APIs
1. **Facebook Graph API**
   - Pages insights
   - Posts & engagement
   - OAuth 2.0

2. **Instagram Graph API**
   - Business account insights
   - Media data
   - OAuth 2.0

3. **LinkedIn API**
   - Profile data
   - Share analytics
   - OAuth 2.0

### Database
- **Primary**: PostgreSQL
- **Optional**: MongoDB (for document storage)
- **Cache**: Redis

### Deployment
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Cloud Ready**: AWS, GCP, Azure compatible

---

## /sp.specify - System Specification

### 1. Frontend (Next.js)

#### Pages
```
/                    - Landing page
/auth/login          - Login page
/auth/callback       - OAuth callback
/dashboard           - Main dashboard
/dashboard/facebook  - Facebook analytics
/dashboard/instagram - Instagram analytics
/dashboard/linkedin  - LinkedIn analytics
/settings            - Account settings
```

#### Components
- AuthProvider - Authentication context
- Navbar - Navigation
- Sidebar - Dashboard navigation
- ConnectAccountCard - OAuth connection UI
- AnalyticsChart - Data visualization
- MetricsCard - KPI display
- SyncStatus - Data sync indicator

#### Features
- OAuth 2.0 flow initiation
- Real-time data display
- Responsive design
- Error handling
- Loading states

### 2. Backend (Django)

#### Apps
```
core/              - Settings, configuration
users/             - User management
social_accounts/   - Social media account management
analytics/         - Data analytics
api/              - REST API endpoints
```

#### Models

**User** (Extended Django User)
```python
- id (UUID)
- email
- password (hashed)
- created_at
- updated_at
```

**SocialAccount**
```python
- id (UUID)
- user (ForeignKey)
- platform (facebook/instagram/linkedin)
- platform_user_id
- access_token (encrypted)
- refresh_token (encrypted)
- token_expires_at
- is_active
- created_at
- updated_at
```

**Analytics**
```python
- id (UUID)
- social_account (ForeignKey)
- metric_type
- metric_value
- period_start
- period_end
- raw_data (JSON)
- created_at
```

#### API Endpoints
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/user

GET    /api/social-accounts/
POST   /api/social-accounts/connect
DELETE /api/social-accounts/{id}/disconnect
POST   /api/social-accounts/{id}/refresh

GET    /api/analytics/
GET    /api/analytics/facebook
GET    /api/analytics/instagram
GET    /api/analytics/linkedin
POST   /api/analytics/sync
```

### 3. Backend Services (Node.js)

#### Structure
```
src/
├── connectors/
│   ├── FacebookConnector.js
│   ├── InstagramConnector.js
│   └── LinkedInConnector.js
├── etl/
│   ├── FacebookETL.js
│   ├── InstagramETL.js
│   └── LinkedInETL.js
├── jobs/
│   ├── syncScheduler.js
│   └── tokenRefresher.js
├── utils/
│   ├── logger.js
│   └── errorHandler.js
└── server.js
```

#### Endpoints
```
POST   /api/facebook/auth
GET    /api/facebook/insights
POST   /api/facebook/sync

POST   /api/instagram/auth
GET    /api/instagram/insights
POST   /api/instagram/sync

POST   /api/linkedin/auth
GET    /api/linkedin/analytics
POST   /api/linkedin/sync

POST   /api/etl/run
GET    /api/etl/status
```

#### ETL Pipeline
1. **Extract**: Fetch data from APIs
2. **Transform**: Normalize data structure
3. **Load**: Store in database via Django API

### 4. Database Schema

#### PostgreSQL Tables
```sql
-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Social Accounts
CREATE TABLE social_accounts (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    platform VARCHAR(50),
    platform_user_id VARCHAR(255),
    access_token TEXT,
    refresh_token TEXT,
    token_expires_at TIMESTAMP,
    is_active BOOLEAN,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Analytics
CREATE TABLE analytics (
    id UUID PRIMARY KEY,
    social_account_id UUID REFERENCES social_accounts(id),
    metric_type VARCHAR(100),
    metric_value DECIMAL,
    period_start TIMESTAMP,
    period_end TIMESTAMP,
    raw_data JSONB,
    created_at TIMESTAMP
);
```

---

## /sp.task - Actionable Tasks

### Phase 1: Setup
- [ ] Initialize Git repository
- [ ] Create project directory structure
- [ ] Setup Django project
- [ ] Setup Node.js project
- [ ] Setup Next.js project
- [ ] Configure Docker Compose

### Phase 2: Backend (Django)
- [ ] Create Django apps (users, social_accounts, analytics)
- [ ] Define database models
- [ ] Create serializers
- [ ] Implement REST API endpoints
- [ ] Setup JWT authentication
- [ ] Configure CORS

### Phase 3: OAuth & API Integration
- [ ] Register apps on Facebook/Instagram/LinkedIn
- [ ] Implement OAuth 2.0 flow (Django)
- [ ] Store OAuth tokens securely
- [ ] Implement token refresh logic

### Phase 4: Backend Services (Node.js)
- [ ] Create API connectors
- [ ] Implement Facebook Graph API integration
- [ ] Implement Instagram Graph API integration
- [ ] Implement LinkedIn API integration
- [ ] Build ETL pipelines
- [ ] Setup scheduled jobs

### Phase 5: Frontend (Next.js)
- [ ] Setup Next.js with TypeScript
- [ ] Create authentication pages
- [ ] Implement OAuth flow UI
- [ ] Build dashboard layout
- [ ] Create analytics components
- [ ] Integrate with backend APIs

### Phase 6: Testing & Documentation
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Add error handling
- [ ] Setup logging
- [ ] Write API documentation
- [ ] Create user guide

---

## /sp.plan - Execution Plan

### Phase 1: Foundation (Week 1)
**Goal**: Setup development environment

1. Initialize Git repository
2. Create directory structure
3. Setup Django with PostgreSQL
4. Setup Node.js with Express
5. Setup Next.js with TypeScript
6. Configure Docker Compose
7. Create base documentation

**Deliverable**: Running development environment

### Phase 2: Backend Core (Week 2)
**Goal**: Build Django backend

1. Create Django apps
2. Define models (User, SocialAccount, Analytics)
3. Run migrations
4. Create serializers
5. Build REST API endpoints
6. Implement JWT authentication
7. Setup CORS and middleware

**Deliverable**: Working REST API

### Phase 3: OAuth Implementation (Week 3)
**Goal**: Implement OAuth 2.0 flows

1. Register developer apps
2. Implement OAuth redirect URLs
3. Handle authorization codes
4. Exchange codes for tokens
5. Store tokens securely
6. Implement token refresh
7. Add token validation

**Deliverable**: Complete OAuth integration

### Phase 4: API Services (Week 4)
**Goal**: Build Node.js services

1. Create Express server
2. Build Facebook connector
3. Build Instagram connector
4. Build LinkedIn connector
5. Implement error handling
6. Add request logging
7. Test API connections

**Deliverable**: Working API connectors

### Phase 5: ETL Pipeline (Week 5)
**Goal**: Build data processing

1. Design ETL architecture
2. Implement Facebook ETL
3. Implement Instagram ETL
4. Implement LinkedIn ETL
5. Setup scheduled jobs
6. Add data validation
7. Implement retry logic

**Deliverable**: Automated data sync

### Phase 6: Frontend (Week 6-7)
**Goal**: Build user interface

1. Create app router structure
2. Build authentication pages
3. Implement OAuth UI flow
4. Create dashboard layout
5. Build analytics components
6. Add data visualization
7. Implement responsive design

**Deliverable**: Complete frontend

### Phase 7: Polish & Deploy (Week 8)
**Goal**: Production ready

1. Add comprehensive error handling
2. Implement logging
3. Write tests
4. Optimize performance
5. Security audit
6. Write documentation
7. Deploy to staging

**Deliverable**: Production-ready application

---

## /sp.implementation - Implementation Details

### OAuth 2.0 Flow

```
1. User clicks "Connect Facebook"
2. Frontend redirects to Facebook OAuth URL
3. User authorizes app on Facebook
4. Facebook redirects to callback URL with code
5. Backend exchanges code for access token
6. Backend stores encrypted token in database
7. Backend returns success to frontend
8. Frontend displays connected status
```

### ETL Process

```
1. Scheduler triggers sync job (every 6 hours)
2. Node service fetches data from API
3. Transform data to standard format
4. Send data to Django API
5. Django validates and stores data
6. Update sync status
7. Log results
```

### Security Measures

1. **Token Storage**: Encrypt tokens using Fernet
2. **API Keys**: Store in environment variables
3. **HTTPS**: Required in production
4. **CORS**: Whitelist frontend domain
5. **Rate Limiting**: 100 requests/minute
6. **Input Validation**: Sanitize all inputs
7. **Error Messages**: No sensitive data in errors

---

## Success Criteria

- ✅ All APIs successfully integrated
- ✅ OAuth flow works for all platforms
- ✅ ETL pipeline runs reliably
- ✅ Frontend displays data correctly
- ✅ Tests pass (80%+ coverage)
- ✅ Documentation complete
- ✅ Deployable via Docker
- ✅ Code follows style guides
