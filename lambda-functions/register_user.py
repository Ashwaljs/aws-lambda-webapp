import json
import boto3
import uuid
from datetime import datetime

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Users')

def lambda_handler(event, context):
    headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'OPTIONS,POST'
    }

    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': headers, 'body': ''}

    try:
        body = json.loads(event.get('body', '{}'))
        name = body.get('name', '').strip()
        email = body.get('email', '').strip()
        phone = body.get('phone', '').strip()

        if not name or not email:
            return {
                'statusCode': 400,
                'headers': headers,
                'body': json.dumps({'error': 'Name and email are required'})
            }

        user_id = str(uuid.uuid4())[:8].upper()
        timestamp = datetime.utcnow().isoformat()

        table.put_item(Item={
            'userId': user_id,
            'name': name,
            'email': email,
            'phone': phone,
            'timestamp': timestamp
        })

        return {
            'statusCode': 200,
            'headers': headers,
            'body': json.dumps({
                'message': 'User registered successfully!',
                'userId': user_id,
                'name': name,
                'email': email,
                'timestamp': timestamp
            })
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'headers': headers,
            'body': json.dumps({'error': str(e)})
        }
