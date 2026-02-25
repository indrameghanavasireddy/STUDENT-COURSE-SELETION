# Deployment Guide

## Prerequisites

- AWS Account
- AWS CLI installed and configured
- Node.js and npm installed
- Git installed

## Build Commands

### Development
```bash
npm run dev
```
Runs on http://localhost:3000

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## Deployment Options

---

## 1. AWS Amplify Deployment (Recommended)

AWS Amplify provides the easiest deployment with CI/CD integration.

### Step 1: Install Amplify CLI
```bash
npm install -g @aws-amplify/cli
```

### Step 2: Configure AWS Credentials
```bash
amplify configure
```
Follow the prompts to set up your AWS credentials.

### Step 3: Initialize Amplify
```bash
amplify init
```
Configuration:
- Project name: `course-scheduling-system`
- Environment: `production`
- Default editor: Choose your editor
- App type: `javascript`
- Framework: `react`
- Source directory: `src`
- Distribution directory: `dist`
- Build command: `npm run build`
- Start command: `npm run dev`

### Step 4: Add Hosting
```bash
amplify add hosting
```
Choose:
- Hosting with Amplify Console (Managed hosting with custom domains, SSL)
- Manual deployment

### Step 5: Publish
```bash
amplify publish
```

Your app will be deployed and you'll receive a URL like:
`https://main.d1234567890.amplifyapp.com`

### Step 6: Custom Domain (Optional)
1. Go to AWS Amplify Console
2. Select your app
3. Click "Domain management"
4. Add your custom domain
5. Follow DNS configuration steps

### Continuous Deployment with Git
```bash
amplify add hosting
```
Choose: "Hosting with Amplify Console (Managed hosting with custom domains, SSL)"
Select: "Continuous deployment (Git-based deployments)"

Connect your GitHub/GitLab/Bitbucket repository for automatic deployments on push.

---

## 2. Amazon S3 + CloudFront Deployment

For more control and cost optimization.

### Step 1: Build the Application
```bash
npm run build
```

### Step 2: Create S3 Bucket
```bash
aws s3 mb s3://course-scheduling-app-prod --region us-east-1
```

### Step 3: Configure Bucket for Static Hosting
```bash
aws s3 website s3://course-scheduling-app-prod \
  --index-document index.html \
  --error-document index.html
```

### Step 4: Create Bucket Policy
Create `s3-bucket-policy.json`:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::course-scheduling-app-prod/*"
    }
  ]
}
```

Apply policy:
```bash
aws s3api put-bucket-policy \
  --bucket course-scheduling-app-prod \
  --policy file://s3-bucket-policy.json
```

### Step 5: Upload Files
```bash
aws s3 sync dist/ s3://course-scheduling-app-prod \
  --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "index.html" \
  --acl public-read

aws s3 cp dist/index.html s3://course-scheduling-app-prod/index.html \
  --cache-control "no-cache" \
  --acl public-read
```

### Step 6: Create CloudFront Distribution

Create `cloudfront-config.json`:
```json
{
  "CallerReference": "course-scheduling-app-1234567890",
  "Comment": "Course Scheduling System CDN",
  "DefaultRootObject": "index.html",
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "S3-course-scheduling-app-prod",
        "DomainName": "course-scheduling-app-prod.s3.amazonaws.com",
        "S3OriginConfig": {
          "OriginAccessIdentity": ""
        }
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "S3-course-scheduling-app-prod",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["GET", "HEAD"]
    },
    "Compress": true,
    "ForwardedValues": {
      "QueryString": false,
      "Cookies": {
        "Forward": "none"
      }
    }
  },
  "CustomErrorResponses": {
    "Quantity": 1,
    "Items": [
      {
        "ErrorCode": 404,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 300
      }
    ]
  },
  "Enabled": true
}
```

Create distribution:
```bash
aws cloudfront create-distribution --distribution-config file://cloudfront-config.json
```

Or use simplified command:
```bash
aws cloudfront create-distribution \
  --origin-domain-name course-scheduling-app-prod.s3.amazonaws.com \
  --default-root-object index.html
```

### Step 7: Get CloudFront URL
```bash
aws cloudfront list-distributions --query "DistributionList.Items[0].DomainName"
```

Your app will be available at: `https://d1234567890.cloudfront.net`

### Step 8: Invalidate Cache (After Updates)
```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

---

## 3. Automated Deployment Script

Create `deploy.sh`:
```bash
#!/bin/bash

echo "Building application..."
npm run build

echo "Uploading to S3..."
aws s3 sync dist/ s3://course-scheduling-app-prod \
  --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "index.html"

aws s3 cp dist/index.html s3://course-scheduling-app-prod/index.html \
  --cache-control "no-cache"

echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"

echo "Deployment complete!"
```

Make executable:
```bash
chmod +x deploy.sh
```

Run:
```bash
./deploy.sh
```

---

## Environment Variables

### Development (.env.local)
```
VITE_API_URL=http://localhost:3000/api
```

### Production (.env.production)
```
VITE_API_URL=https://api.yourdomain.com
VITE_AWS_REGION=us-east-1
```

### Using Environment Variables in Code
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## SSL Certificate (HTTPS)

### For CloudFront:
1. Request certificate in AWS Certificate Manager (ACM)
2. Must be in `us-east-1` region
3. Validate domain ownership
4. Attach to CloudFront distribution

```bash
aws acm request-certificate \
  --domain-name yourdomain.com \
  --subject-alternative-names www.yourdomain.com \
  --validation-method DNS \
  --region us-east-1
```

---

## Monitoring and Logs

### CloudWatch Logs
```bash
aws logs tail /aws/amplify/course-scheduling-app --follow
```

### S3 Access Logs
Enable logging:
```bash
aws s3api put-bucket-logging \
  --bucket course-scheduling-app-prod \
  --bucket-logging-status file://logging.json
```

---

## Cost Optimization

1. **Enable S3 Intelligent-Tiering**
```bash
aws s3api put-bucket-intelligent-tiering-configuration \
  --bucket course-scheduling-app-prod \
  --id EntireBucket \
  --intelligent-tiering-configuration file://tiering.json
```

2. **CloudFront Caching**: Set appropriate TTL values
3. **Compress Assets**: Enable Gzip/Brotli compression
4. **Use CloudFront Price Class**: Select appropriate price class

---

## Rollback Strategy

### S3 Versioning
Enable versioning:
```bash
aws s3api put-bucket-versioning \
  --bucket course-scheduling-app-prod \
  --versioning-configuration Status=Enabled
```

Restore previous version:
```bash
aws s3api list-object-versions \
  --bucket course-scheduling-app-prod \
  --prefix index.html

aws s3api copy-object \
  --bucket course-scheduling-app-prod \
  --copy-source course-scheduling-app-prod/index.html?versionId=VERSION_ID \
  --key index.html
```

---

## Troubleshooting

### Issue: 404 on Refresh
**Solution**: Configure CloudFront custom error responses to return index.html for 404 errors.

### Issue: Old Content Showing
**Solution**: Invalidate CloudFront cache:
```bash
aws cloudfront create-invalidation --distribution-id ID --paths "/*"
```

### Issue: CORS Errors
**Solution**: Configure S3 CORS policy:
```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": []
  }
]
```

Apply:
```bash
aws s3api put-bucket-cors \
  --bucket course-scheduling-app-prod \
  --cors-configuration file://cors.json
```

---

## Security Best Practices

1. **Enable S3 Block Public Access** (except for static hosting)
2. **Use CloudFront Origin Access Identity** (OAI)
3. **Enable AWS WAF** for CloudFront
4. **Implement Content Security Policy** headers
5. **Regular security audits**

---

## Performance Optimization

1. **Code Splitting**: Already configured with Vite
2. **Lazy Loading**: Implement for routes
3. **Image Optimization**: Use WebP format
4. **Minification**: Enabled in production build
5. **Tree Shaking**: Automatic with Vite

---

## CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to AWS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v1
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Deploy to S3
        run: aws s3 sync dist/ s3://course-scheduling-app-prod --delete
      
      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

---

## Support

For deployment issues:
- AWS Support: https://console.aws.amazon.com/support
- AWS Documentation: https://docs.aws.amazon.com
- Community Forums: https://forums.aws.amazon.com
