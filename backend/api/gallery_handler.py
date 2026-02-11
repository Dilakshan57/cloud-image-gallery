import json
import boto3
import os

dynamodb = boto3.resource('dynamodb')
table = dynamodb.LargeTable(os.environ['DYNAMODB_TABLE']) # Using LargeTable for demo/scale

def lambda_handler(event, context):
    """
    API Gateway handler to fetch gallery metadata.
    """
    try:
        response = table.scan()
        items = response.get('Items', [])
        
        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps(items)
        }
    except Exception as e:
        return {
            'statusCode': 500,
            'body': json.dumps({'error': str(e)})
        }
