# Social Media Integration Platform

A production-ready, learning-oriented full-stack application for integrating and managing multiple social media platforms.

## Architecture Overview

```
┌─────────────────┐
│   Next.js       │
│   Frontend      │
└────────┬────────┘
         │
    ┌────▼────┐
    │  Django │
    │  Backend│
    └────┬────┘
         │
    ┌────▼────────────┐
    │  Node.js/Express│
    │  API Services   │
    └────┬────────────┘
         │
    ┌────▼─────────────────────────┐
    │  Third-Party APIs            │
    │  Facebook | Instagram | LinkedIn │
    └──────────────────────────────┘
```

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

### Backend
- **Django 5.0** - Python web framework
- **Django REST Framework** - API development
- **PostgreSQL** - Primary database
- **Redis** - Caching & sessions

### API Services
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Axios** - API requests
- **Node-cron** - Scheduled jobs

### Authentication
- **OAuth 2.0** - Third-party authentication
- **JWT** - Token-based auth

## Features

- ✅ Multi-platform OAuth 2.0 authentication
- ✅ Facebook & Instagram integration
- ✅ LinkedIn integration
- ✅ Automated ETL pipelines
- ✅ Real-time data synchronization
- ✅ Analytics dashboard
- ✅ Token management & refresh
- ✅ Error handling & logging
- ✅ Docker support

## Project Structure

```
├── backend/              # Django application
│   ├── api/             # REST API endpoints
│   ├── core/            # Core settings
│   ├── users/           # User management
│   ├── social_accounts/ # Social media accounts
│   └── manage.py
├── services/            # Node.js API services
│   ├── src/
│   │   ├── connectors/  # API connectors
│   │   ├── etl/         # ETL pipelines
│   │   ├── jobs/        # Scheduled jobs
│   │   └── server.js
│   └── package.json
├── frontend/            # Next.js application
│   ├── src/
│   │   ├── app/         # App router pages
│   │   ├── components/  # React components
│   │   ├── lib/         # Utilities
│   │   └── types/       # TypeScript types
│   └── package.json
├── docker-compose.yml   # Docker orchestration
└── docs/               # Documentation
```

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- Redis (optional)

### Installation

1. **Clone the repository**
```bash
git init
```

2. **Setup Django Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

3. **Setup Node.js Services**
```bash
cd services
npm install
npm run dev
```

4. **Setup Next.js Frontend**
```bash
cd frontend
npm install
npm run dev
```

5. **Environment Variables**
Create `.env` files in each directory (see `.env.example` files)

## Environment Variables

### Backend (.env)
```
SECRET_KEY=your-secret-key
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
REDIS_URL=redis://localhost:6379/0
NODE_SERVICES_URL=http://localhost:3001
```

### Services (.env)
```
PORT=3001
FACEBOOK_APP_ID=your-app-id
FACEBOOK_APP_SECRET=your-app-secret
INSTAGRAM_APP_ID=your-app-id
INSTAGRAM_APP_SECRET=your-app-secret
LINKEDIN_CLIENT_ID=your-client-id
LINKEDIN_CLIENT_SECRET=your-client-secret
DJANGO_API_URL=http://localhost:8000
```

### Frontend (.env)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## API Documentation

- Django Admin: http://localhost:8000/admin
- Django API: http://localhost:8000/api
- Node Services: http://localhost:3001
- Frontend: http://localhost:3000

## Development Workflow

1. **Feature Development**
   - Create feature branch
   - Implement backend models/APIs
   - Create API connectors
   - Build frontend components
   - Test integration
   - Submit PR

2. **Testing**
   - Backend: `python manage.py test`
   - Services: `npm test`
   - Frontend: `npm test`

3. **Deployment**
   - Use Docker Compose for production
   - Configure environment variables
   - Setup SSL certificates
   - Configure reverse proxy

## Learning Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [OAuth 2.0 Guide](https://oauth.net/2/)
- [Facebook Graph API](https://developers.facebook.com/docs/graph-api)
- [Instagram API](https://developers.facebook.com/docs/instagram-api)
- [LinkedIn API](https://docs.microsoft.com/en-us/linkedin/)

## Security Best Practices

- Never commit API keys or secrets
- Use environment variables
- Implement rate limiting
- Validate all inputs
- Use HTTPS in production
- Rotate tokens regularly
- Implement proper CORS policies

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - See LICENSE file for details

## Support

For questions and support:
- Create an issue on GitHub
- Check documentation in `/docs`
- Review code examples

---

**Built for learning and production use** 🚀
