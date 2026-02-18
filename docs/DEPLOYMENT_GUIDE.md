# 📖 Complete Deployment Guide

## Overview

This guide walks through deploying the full AWS Lambda Serverless Web Application.

**Architecture:** Browser → S3 → API Gateway → Lambda → DynamoDB

**Estimated Time:** 30–45 minutes  
**Estimated Cost:** $0–$2/month (mostly free tier)

---

## Part 1: DynamoDB Setup

1. Go to [DynamoDB Console](https://console.aws.amazon.com/dynamodb)
2. Click **Create table**
   - Table name: `Users`
   - Partition key: `userId` (String)
   - Leave Sort key empty
   - Table settings: Default
3. Wait 1–2 minutes for table to become Active

---

## Part 2: Lambda Functions

For each of the 6 functions:

1. Go to [Lambda Console](https://console.aws.amazon.com/lambda)
2. Click **Create function** → **Author from scratch**
   - Function name: (see table below)
   - Runtime: **Python 3.12**
   - Architecture: **x86_64**
3. In the **Code** tab → paste code from the corresponding `.py` file
4. Click **Deploy**
5. Go to **Configuration** → **General configuration** → Edit
   - Memory: **256 MB**
   - Timeout: **30 seconds**
6. For functions needing DynamoDB (register-user, get-users):
   - Configuration → Permissions → click the Role name
   - In IAM, click **Attach policies**
   - Search and attach: **AmazonDynamoDBFullAccess**

---

## Part 3: API Gateway

1. Go to [API Gateway Console](https://console.aws.amazon.com/apigateway)
2. Click **Create API** → **REST API** → Build
   - API name: `lambda-webapp-api`
   - Endpoint Type: Regional
3. For each endpoint, create a Resource then Method:

   ```
   /register  → POST → register-user  Lambda
   /process   → POST → process-data   Lambda
   /calculate → POST → calculator     Lambda
   /users     → GET  → get-users      Lambda
   /info      → GET  → system-info    Lambda
   /health    → GET  → health-check   Lambda
   ```

4. **Enable CORS on each resource:**
   - Click the resource → Actions → Enable CORS → Enable CORS and replace existing headers

5. **Deploy the API:**
   - Actions → Deploy API
   - Deployment stage: `prod`
   - Click **Deploy**

6. **Copy the Invoke URL** (shown at the top of the stage)
   - Format: `https://XXXXXXXXXX.execute-api.us-east-1.amazonaws.com/prod`

---

## Part 4: Frontend Deployment

1. Open `frontend/config.js`
2. Replace `YOUR_API_GATEWAY_URL_HERE` with the Invoke URL from Step 3
3. Go to [S3 Console](https://console.aws.amazon.com/s3) → **Create bucket**
   - Bucket name: `lambda-webapp-frontend-YOURNAME` (must be globally unique)
   - Region: same as your Lambda functions
4. **Enable static website hosting:**
   - Properties tab → Static website hosting → Enable
   - Index document: `index.html`
5. **Make bucket public:**
   - Permissions tab → Block public access → Edit → Uncheck all → Save
   - Permissions tab → Bucket policy → Edit → Paste:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Sid": "PublicReadGetObject",
       "Effect": "Allow",
       "Principal": "*",
       "Action": "s3:GetObject",
       "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
     }]
   }
   ```
6. **Upload frontend files:**
   - Objects tab → Upload → Add files
   - Upload: `index.html`, `style.css`, `app.js`, `config.js`
7. Open the S3 website endpoint URL in your browser

---

## Testing

| Test | Steps | Expected |
|------|-------|----------|
| Health Check | Open site, check status bar | ✅ API Online |
| Register User | Fill name+email → Register | Success message with User ID |
| Text Processing | Enter text → Analyze | Word/char counts |
| Calculator | Enter 10, 5, Add | Result: 15 |
| Get Users | Click Get All Users | Table of registered users |
| System Info | Click Get System Info | Lambda environment details |

---

## Security Hardening (Production)

| Recommendation | Implementation |
|---|---|
| Authentication | AWS Cognito User Pool + API Gateway Authorizer |
| HTTPS | CloudFront distribution in front of S3 |
| CORS restriction | Update Lambda CORS headers to your domain only |
| Rate limiting | API Gateway → Usage Plans → Throttling |
| API Keys | API Gateway → API Keys → Usage Plans |
| DynamoDB encryption | Tables → Manage encryption → AWS managed key |
| Input validation | Sanitize all inputs in Lambda handler code |

---

## Monitoring

- **Lambda logs:** CloudWatch → Log groups → `/aws/lambda/FUNCTION-NAME`
- **API Gateway metrics:** API Gateway → Stages → prod → Logs/Tracing
- **DynamoDB metrics:** DynamoDB → Tables → Users → Metrics tab

---

## Cost Breakdown

| Service | Free Tier | Beyond Free |
|---------|-----------|-------------|
| Lambda | 1M requests/month | $0.20/1M |
| API Gateway | 1M requests/month | $3.50/1M |
| DynamoDB | 25GB + 25 WCU/RCU | $0.25/GB |
| S3 | 5GB storage | $0.023/GB |

**Estimated monthly cost (moderate usage): $0.50 – $2.00**
