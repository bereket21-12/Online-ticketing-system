# Online Ticketing System - Backend

Ethiopian online ticketing platform built with NestJS, Prisma, and PostgreSQL.

## Project Setup

```bash
$ npm install
```

## Database Setup

```bash
# Push schema to database
$ npx prisma db push

# Run default seed (permissions only)
$ npm run seed

# Run Ethiopian seed data (full dataset)
$ npm run seed:ethiopian
```

## Compile and Run

```bash
# development
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run Tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Seed Data

The Ethiopian seed data populates the database with realistic Ethiopian events, venues, users, and ticket types.

### Demo Users

All demo users use the same password hash. For testing, use any password (the system uses bcrypt).

| Email | Name | Role | Phone | City |
|-------|------|------|-------|------|
| `admin@ethiotickets.et` | System Admin | ADMIN | +251911223344 | Addis Ababa |
| `organizer1@ethiotickets.et` | Abebe Kebede | ORGANIZER | +251912345678 | Addis Ababa |
| `organizer2@ethiotickets.et` | Mariam Worku | ORGANIZER | +251923456789 | Addis Ababa |
| `organizer3@ethiotickets.et` | Tadesse Alemu | ORGANIZER | +251934567890 | Hawassa |
| `organizer4@ethiotickets.et` | Hanna Bekele | ORGANIZER | +251945678901 | Bahir Dar |
| `user1@ethiotickets.et` | Yonas Getachew | USER | +251956789012 | Addis Ababa |
| `user2@ethiotickets.et` | Selam Tadesse | USER | +251967890123 | Addis Ababa |
| `user3@ethiotickets.et` | Dawit Mulugeta | USER | +251978901234 | Dire Dawa |
| `user4@ethiotickets.et` | Rahel Assefa | USER | +251989012345 | Mekelle |
| `user5@ethiotickets.et` | Samuel Zeleke | USER | +251990123456 | Adama |
| `user6@ethiotickets.et` | Tigist Haile | USER | +251901234567 | Jimma |
| `user7@ethiotickets.et` | Kalkidan Mengistu | USER | +251912345670 | Addis Ababa |
| `user8@ethiotickets.et` | Henok Gebremichael | USER | +251923456781 | Addis Ababa |
| `user9@ethiotickets.et` | Fikirte Lemma | USER | +251934567892 | Addis Ababa |
| `user10@ethiotickets.et` | Bereket Solomon | USER | +251945678903 | Addis Ababa |

### Roles & Permissions

| Role | Description |
|------|-------------|
| SUPER_ADMIN | Full system access, manage all roles/permissions |
| ADMIN | Full access except role/permission management |
| ORGANIZER | Create/manage events, venues, categories, ticket types |
| USER | View events, purchase tickets, view own tickets |

### Sample Events (16 total)

- **Ethio Jazz Festival 2025** - Millennium Hall, Addis Ababa
- **Timket Festival Celebration** - Meskel Square, Addis Ababa
- **Addis Comedy Night** - National Theatre, Addis Ababa
- **Hawassa Cultural Festival** - Hawassa University Main Hall
- **Bahir Dar Music & Arts Festival** - Bahir Dar Stadium
- **Ethiopia Tech Summit 2025** - Hilton Addis Ababa
- **Addis Food Festival** - Meskel Square
- **Dire Dawa International Trade Fair** - Dire Dawa Stadium
- **Meskel Festival** - Meskel Square
- **Ethiopian Contemporary Art Exhibition** - Alliance Ethio-Française
- **Great Ethiopian Run 2025** - Meskel Square
- **Adama University Career Fair** - Adama Sci & Tech University
- **Jimma Coffee Festival** - Jimma University Main Hall
- **Mekelle Cultural Heritage Week** - Mekelle Stadium
- **New Year's Eve Gala** - Sheraton Addis
- **Enkutatash Family Festival** - Entoto Park Amphitheater

### Venues (18 total)

**Addis Ababa:** Millennium Hall (10K), Addis Ababa Stadium (35K), Hilton Grand Ballroom (2K), Sheraton Grand Ballroom (1.5K), National Theatre (1.2K), Alliance Ethio-Française (500), Meskel Square (50K), Entoto Park Amphitheater (5K), Ghion Hotel (800), Capital Hotel (600), Jupiter Hotel (400), Dreamliner Hotel (1K)

**Regional:** Hawassa University (3K), Bahir Dar Stadium (25K), Dire Dawa Stadium (18K), Mekelle Stadium (20K), Adama University (2K), Jimma University (2.5K)

### Categories (12)

Music Concert, Traditional & Cultural, Comedy Show, Theater & Drama, Sports & Fitness, Tech & Innovation, Business & Networking, Food & Drink Festival, Art & Exhibition, Religious & Spiritual, Education & Workshop, Family & Kids

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/ticketing_db
JWT_SECRET=your-secret-key
SERVER_URL=http://localhost:3001
CORS_ORIGIN=http://localhost:3000
```

## API Endpoints

- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh access token
- `GET /events` - List events
- `POST /events` - Create event (ORGANIZER+)
- `GET /events/:id` - Get event details
- `POST /tickets` - Purchase ticket
- `GET /tickets/my-tickets` - User's tickets
- `GET /venues` - List venues
- `GET /categories` - List categories

## License

UNLICENSED