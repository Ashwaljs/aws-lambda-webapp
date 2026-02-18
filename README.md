# ☁️ AWS Lambda Serverless Web Application

A production-ready serverless web application built with AWS Lambda, API Gateway, DynamoDB, and S3.

![Architecture](https://img.shields.io/badge/Architecture-Serverless-orange?style=flat-square&logo=amazonaws)
![Python](https://img.shields.io/badge/Backend-Python%203.12-blue?style=flat-square&logo=python)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🏗️ Architecture

```
User Browser
     │
     ▼
S3 Static Website  ◄── Frontend (HTML/CSS/JS)
     │
     ▼
API Gateway        ◄── REST API (6 endpoints)
     │
     ▼
Lambda Functions   ◄── 6 Python 3.12 functions
     │
     ▼
DynamoDB           ◄── NoSQL Database
```

---

## ✨ Features

| Feature | Endpoint | Description |
|---------|----------|-------------|
| User Registration | `POST /register` | Store users in DynamoDB |
| Text Processing | `POST /process` | Analyze, uppercase, lowercase, reverse |
| Calculator | `POST /calculate` | Add, subtract, multiply, divide, power |
| User Management | `GET /users` | View all registered users |
| System Info | `GET /info` | Lambda environment details |
| Health Check | `GET /health` | API uptime monitoring |

---

## 📁 Project Structure

```
lambda-webapp/
├── frontend/
│   ├── index.html       # Main web page
│   ├── style.css        # AWS-themed styling
│   ├── app.js           # JavaScript application logic
│   └── config.js        # API Gateway URL config  ← UPDATE THIS
├── lambda-functions/
│   ├── register_user.py
│   ├── process_data.py
│   ├── calculator.py
│   ├── get_users.py
│   ├── system_info.py
│   └── health_check.py
├── docs/
│   ├── DEPLOYMENT_GUIDE.md
│   └── QUICK_START.md
├── .github/workflows/
│   └── validate.yml     # CI – syntax checks on every push
└── README.md
```

---

## 🚀 Quick Deploy (30 minutes)

### Prerequisites
- AWS Account (free tier works)
- Basic AWS Console knowledge

### Step 1 – DynamoDB (2 min)
1. Go to [DynamoDB Console](https://console.aws.amazon.com/dynamodb)
2. Create table → **Name:** `Users` | **Partition key:** `userId` (String)

### Step 2 – Lambda Functions (15 min)

For each file in `lambda-functions/`:

| Function Name | Code File | Needs DynamoDB? |
|---|---|---|
| `register-user` | `register_user.py` | ✅ Yes |
| `process-data` | `process_data.py` | ❌ No |
| `calculator` | `calculator.py` | ❌ No |
| `get-users` | `get_users.py` | ✅ Yes |
| `system-info` | `system_info.py` | ❌ No |
| `health-check` | `health_check.py` | ❌ No |

1. Go to [Lambda Console](https://console.aws.amazon.com/lambda) → **Create function**
2. Runtime: **Python 3.12** | Architecture: **x86_64**
3. Paste code from the matching `.py` file
4. For functions marked **Yes**: Configuration → Permissions → Role → Attach **AmazonDynamoDBFullAccess**
5. Set Memory: **256 MB** | Timeout: **30 seconds**

### Step 3 – API Gateway (10 min)
1. Create **REST API** named `lambda-webapp-api`
2. Create 6 resources and connect to Lambda functions:
   ```
   POST /register  → register-user
   POST /process   → process-data
   POST /calculate → calculator
   GET  /users     → get-users
   GET  /info      → system-info
   GET  /health    → health-check
   ```
3. For each resource: **Actions → Enable CORS**
4. **Actions → Deploy API** → Stage: `prod`
5. Copy the **Invoke URL**

### Step 4 – Frontend (3 min)
1. Open `frontend/config.js` and replace `YOUR_API_GATEWAY_URL_HERE` with your Invoke URL
2. Go to [S3 Console](https://console.aws.amazon.com/s3) → Create bucket (unique name)
3. Properties → **Static website hosting** → Enable → Index: `index.html`
4. Permissions → Block Public Access → **Uncheck all** → Save
5. Permissions → Bucket policy → Paste:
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
6. Upload all 4 files from `frontend/`
7. Open the S3 website endpoint URL 🎉

---

## 🧪 Testing

After deployment, test each feature:

```
1. Register a user → Should return a User ID
2. Process text    → Should return word/char counts or transformed text
3. Calculate 10+5  → Should return 15
4. Get all users   → Should show a table of registered users
5. System info     → Should show Lambda environment details
```

---

## 🔧 Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| CORS Error | CORS not enabled | API Gateway → each resource → Enable CORS → Redeploy |
| 403 on register | Missing DynamoDB permissions | Attach `AmazonDynamoDBFullAccess` to Lambda role |
| "API Not Configured" | Wrong URL in config.js | Update `config.js` with correct API Gateway URL, re-upload |
| Lambda timeout | Memory/timeout too low | Set Memory=256MB, Timeout=30s |

---

## 💰 Cost Estimate

Under AWS Free Tier this app is **essentially free**:

| Service | Free Tier | Estimated Cost |
|---------|-----------|---------------|
| Lambda | 1M requests/month | $0 |
| API Gateway | 1M requests/month | $0 |
| DynamoDB | 25 GB + 25 WCU/RCU | $0 |
| S3 | 5 GB storage | $0 |

**Estimated monthly cost for moderate usage: $0.50 – $2.00**

---

## 🔐 Security (Production Checklist)

- [ ] Add **AWS Cognito** authentication
- [ ] Restrict **CORS** to your domain only
- [ ] Add **API Keys** in API Gateway
- [ ] Enable **HTTPS** via CloudFront
- [ ] Configure **throttling / rate limiting**
- [ ] Enable **DynamoDB encryption at rest**
- [ ] Sanitize all user inputs in Lambda functions

---

## 🛠️ Technologies

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Python 3.12 on AWS Lambda
- **API:** AWS API Gateway (REST)
- **Database:** AWS DynamoDB (NoSQL)
- **Hosting:** AWS S3 Static Website Hosting
- **Monitoring:** AWS CloudWatch

---

## 📖 Documentation

- [`docs/QUICK_START.md`](docs/QUICK_START.md) – 30-minute deployment checklist
- [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md) – Detailed step-by-step guide

---

## 📄 License

Free to use for educational and personal projects.

---

**Built with ❤️ using AWS Serverless Services** | Version 1.0 | February 2026
