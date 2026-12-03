# database

MongoDB layer of PMHousing: connection, Mongoose models, seed data. No web server in here.

```
database/
  src/
    connection.ts     connectDB() / disconnectDB()
    models/           one file per collection
    seed.ts           demo + verified data, creates the admin user
    index.ts          what the backend imports: connectDB, models, isValidObjectId
  .env                MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD (seed only)
```

## Collections
| Model | Holds |
|---|---|
| State, SchemeCategory | states / UTs, scheme categories |
| Scheme, EligibilityRule | schemes and the rules the eligibility checker uses |
| Article, Update | guides / articles and latest updates |
| User | accounts (roles: user, buyer, owner, agent, admin) |
| Property, PropertyEnquiry | property listings and enquiries about them |
| ContactMessage, NewsletterSubscriber | contact form and newsletter signups |
| AdminLog | who changed what in the admin panel |

## Seed
```bash
npm run seed        # from the project root (safe to run again, it updates instead of duplicating)
```
