# ⚡ Quick Start Guide – 30-Minute Deployment

## Prerequisites
- ✅ AWS Account
- ✅ Basic AWS Console knowledge

---

## Step 1: DynamoDB (2 min)
1. Open https://console.aws.amazon.com/dynamodb
2. Click **Create table**
3. Table name: `Users`
4. Partition key: `userId` (String)
5. Click **Create table**

---

## Step 2: Lambda Functions (15 min)

Create each function below (Runtime: Python 3.12):

| Function Name   | Code File          | DynamoDB Access? |
|-----------------|--------------------|------------------|
| register-user   | register_user.py   | ✅ Yes            |
| process-data    | process_data.py    | ❌ No             |
| calculator      | calculator.py      | ❌ No             |
| get-users       | get_users.py       | ✅ Yes            |
| system-info     | system_info.py     | ❌ No             |
| health-check    | health_check.py    | ❌ No             |

**For functions requiring DynamoDB access:**
Go to Configuration → Permissions → click the Role → Attach policy: `AmazonDynamoDBFullAccess`

---

## Step 3: API Gateway (10 min)

1. Create REST API named `lambda-webapp-api`
2. Create resources and methods:
   - `POST /register` → register-user
   - `POST /process` → process-data
   - `POST /calculate` → calculator
   - `GET  /users` → get-users
   - `GET  /info` → system-info
   - `GET  /health` → health-check
3. Enable CORS on ALL resources
4. Deploy to stage: `prod`
5. **Copy the Invoke URL**

---

## Step 4: Frontend (3 min)

1. Edit `frontend/config.js` → replace `YOUR_API_GATEWAY_URL_HERE` with your Invoke URL
2. Create S3 bucket → enable Static Website Hosting
3. Make bucket public (bucket policy)
4. Upload: `index.html`, `style.css`, `app.js`, `config.js`
5. Open the S3 website URL 🎉

---

## Common Issues

| Problem | Fix |
|---------|-----|
| CORS Error | Enable CORS on all API Gateway resources → Redeploy |
| 403 on register | Add DynamoDB permissions to `register-user` Lambda |
| API not configured | Update `config.js` with correct API Gateway URL |
| Lambda timeout | Set Memory=256MB, Timeout=30s |
