import json
from datetime import datetime

def lambda_handler(event, context):
    headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'OPTIONS,GET'
    }

    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': headers, 'body': ''}

    return {
        'statusCode': 200,
        'headers': headers,
        'body': json.dumps({
            'status': 'healthy',
            'message': 'API is running smoothly ✅',
            'timestamp': datetime.utcnow().isoformat(),
            'version': '1.0',
            'endpoints': ['/register', '/process', '/calculate', '/users', '/info', '/health']
        })
    }
