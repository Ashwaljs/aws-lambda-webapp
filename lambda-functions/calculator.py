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
        num1 = float(body.get('num1', 0))
        num2 = float(body.get('num2', 0))
        operation = body.get('operation', 'add')

        operations = {
            'add':      ('+', num1 + num2),
            'subtract': ('-', num1 - num2),
            'multiply': ('×', num1 * num2),
            'divide':   ('÷', None),
            'power':    ('^', num1 ** num2)
        }

        if operation not in operations:
            return {
                'statusCode': 400,
                'headers': headers,
                'body': json.dumps({'error': f'Unknown operation: {operation}'})
            }

        if operation == 'divide':
            if num2 == 0:
                return {
                    'statusCode': 400,
                    'headers': headers,
                    'body': json.dumps({'error': 'Division by zero is not allowed'})
                }
            symbol, result = '÷', num1 / num2
        else:
            symbol, result = operations[operation]

        return {
            'statusCode': 200,
            'headers': headers,
            'body': json.dumps({
                'message': 'Calculation successful',
                'expression': f'{num1} {symbol} {num2} = {result}',
                'result': result,
                'num1': num1,
                'num2': num2,
                'operation': operation
            })
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'headers': headers,
            'body': json.dumps({'error': str(e)})
        }
