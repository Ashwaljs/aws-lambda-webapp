import json
import os
import platform

def lambda_handler(event, context):
    headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'OPTIONS,GET'
    }

    if event.get('httpMethod') == 'OPTIONS':
        return {'statusCode': 200, 'headers': headers, 'body': ''}

    try:
        info = {
            'functionName': context.function_name,
            'functionVersion': context.function_version,
            'memoryLimit': context.memory_limit_in_mb,
            'remainingTime': context.get_remaining_time_in_millis(),
            'requestId': context.aws_request_id,
            'logGroup': context.log_group_name,
            'logStream': context.log_stream_name,
            'region': os.environ.get('AWS_REGION', 'us-east-1'),
            'runtime': platform.python_version(),
            'platform': platform.system()
        }

        return {
            'statusCode': 200,
            'headers': headers,
            'body': json.dumps({'message': 'System info retrieved', 'info': info})
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'headers': headers,
            'body': json.dumps({'error': str(e)})
        }
