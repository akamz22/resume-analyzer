# Implementation & Deployment Guide

## Quick Start Guide

### Step 1: Initial Setup

1. Navigate to the project directory:
```bash
cd resume-analyzer
```

2. Install all dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Add your Anthropic API key to `.env.local`:
```env
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

### Step 2: Development

Start the development server:
```bash
npm run dev
```

Access the application at: `http://localhost:3000`

### Step 3: Testing

Test the application:
1. Prepare a sample resume (PDF or Word)
2. Copy a job description
3. Upload and analyze
4. Review the results

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Add Environment Variables** in Vercel Dashboard:
   - Go to your project settings
   - Add `ANTHROPIC_API_KEY`
   - Add rate limiting variables if customized

4. **Production Deployment**:
```bash
vercel --prod
```

### Option 2: Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t resume-analyzer .
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=your_key resume-analyzer
```

### Option 3: Traditional Server (Ubuntu/Debian)

1. **Install Node.js**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Clone and Setup**:
```bash
git clone your-repo
cd resume-analyzer
npm install
npm run build
```

3. **Install PM2**:
```bash
npm install -g pm2
```

4. **Start Application**:
```bash
pm2 start npm --name "resume-analyzer" -- start
pm2 save
pm2 startup
```

5. **Setup Nginx** (optional):
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Environment Variables Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | - | Yes |
| `RATE_LIMIT_MAX` | Max requests per window | 10 | No |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | 60000 | No |

## Performance Optimization

### 1. Caching Strategy

Add response caching for repeated analyses:

```typescript
// In app/api/analyze/route.ts
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 3600000; // 1 hour
```

### 2. Database Integration

For production, consider adding a database to store:
- Analysis history
- User sessions
- Common resumes/JDs for faster processing

### 3. CDN Integration

Serve static assets through a CDN:
- Vercel automatically handles this
- For custom deployments, use CloudFlare or AWS CloudFront

## Monitoring & Analytics

### Add Error Tracking (Sentry)

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### Add Analytics (Vercel Analytics)

```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## Security Checklist

- [x] Rate limiting implemented
- [x] File upload validation
- [x] File size limits
- [x] Input sanitization
- [ ] Add CORS configuration for production
- [ ] Implement API key rotation
- [ ] Add request logging
- [ ] Set up security headers
- [ ] Enable HTTPS only

### Security Headers

Add to `next.config.js`:

```javascript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
        ],
      },
    ];
  },
};
```

## Scaling Considerations

### 1. Horizontal Scaling
- Deploy multiple instances behind a load balancer
- Use Redis for distributed rate limiting
- Implement session stickiness if needed

### 2. API Optimization
- Implement request queuing for high load
- Add response compression
- Use streaming responses for large analyses

### 3. Database
For production scale:
- PostgreSQL for structured data
- Redis for caching and rate limiting
- S3 for file storage

## Troubleshooting Production Issues

### High Memory Usage
- Increase Node.js heap size: `NODE_OPTIONS=--max-old-space-size=4096`
- Implement proper garbage collection
- Monitor with PM2 or similar tools

### Slow Response Times
- Check Anthropic API latency
- Implement response caching
- Optimize document parsing
- Consider background job processing

### Rate Limit Issues
- Adjust rate limiting configuration
- Implement user-based rate limiting
- Add authentication for higher limits

## Maintenance

### Regular Updates
```bash
npm update
npm audit fix
```

### Backup Strategy
- Backup environment variables
- Export user data regularly if stored
- Keep deployment configuration versioned

### Monitoring Checklist
- [ ] API response times
- [ ] Error rates
- [ ] Rate limit hits
- [ ] File upload success rates
- [ ] AI analysis success rates

## Cost Optimization

### Anthropic API Usage
- Monitor token usage in Anthropic console
- Implement caching for repeated queries
- Set token limits per request
- Consider batch processing

### Hosting Costs
- Vercel: Free tier covers basic usage
- Self-hosted: Monitor server resources
- CDN: Use caching to reduce bandwidth

## Support & Resources

- Next.js Docs: https://nextjs.org/docs
- Anthropic Docs: https://docs.anthropic.com
- Vercel Deployment: https://vercel.com/docs
- TypeScript Handbook: https://www.typescriptlang.org/docs

---

Need help? Check the main README.md or open an issue!
