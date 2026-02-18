import json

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
        text = body.get('text', '')
        operation = body.get('operation', 'analyze')

        if not text:
            return {
                'statusCode': 400,
                'headers': headers,
                'body': json.dumps({'error': 'Text is required'})
            }

        result = {}
        if operation == 'analyze':
            words = text.split()
            result = {
                'operation': 'Text Analysis',
                'wordCount': len(words),
                'charCount': len(text),
                'charNoSpaces': len(text.replace(' ', '')),
                'sentenceCount': text.count('.') + text.count('!') + text.count('?'),
                'paragraphCount': len([p for p in text.split('\n') if p.strip()])
            }
        elif operation == 'uppercase':
            result = {'operation': 'Uppercase', 'result': text.upper()}
        elif operation == 'lowercase':
            result = {'operation': 'Lowercase', 'result': text.lower()}
        elif operation == 'reverse':
            result = {'operation': 'Reverse', 'result': text[::-1]}
        else:
            return {
                'statusCode': 400,
                'headers': headers,
                'body': json.dumps({'error': f'Unknown operation: {operation}'})
            }

        return {
            'statusCode': 200,
            'headers': headers,
            'body': json.dumps({'message': 'Text processed successfully', 'data': result})
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'headers': headers,
            'body': json.dumps({'error': str(e)})
        }
