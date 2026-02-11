import json
import boto3
import os
import io
from PIL import Image

s3 = boto3.client('s3')
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table(os.environ['DYNAMODB_TABLE'])

def lambda_handler(event, context):
    """
    Triggered by S3 object creation. 
    Resizes image and stores metadata in DynamoDB.
    """
    for record in event['Records']:
        bucket = record['s3']['bucket']['name']
        key = record['s3']['object']['key']
        
        # Skip thumbnails to avoid recursion
        if 'thumbnails/' in key:
            continue
            
        # Download image
        response = s3.get_object(Bucket=bucket, Key=key)
        image_content = response['Body'].read()
        
        # Open and resize
        with Image.open(io.BytesIO(image_content)) as img:
            img.thumbnail((300, 300))
            buffer = io.BytesIO()
            img.save(buffer, format=img.format)
            buffer.seek(0)
            
            # Upload thumbnail
            thumbnail_key = f"thumbnails/{key}"
            s3.put_object(
                Bucket=bucket, 
                Key=thumbnail_key, 
                Body=buffer, 
                ContentType=response['ContentType']
            )
            
            # Save metadata to DynamoDB
            table.put_item(
                Item={
                    'ImageID': key,
                    'OriginalPath': f"s3://{bucket}/{key}",
                    'ThumbnailPath': f"s3://{bucket}/{thumbnail_key}",
                    'Format': img.format,
                    'Size': len(image_content),
                    'Timestamp': record['eventTime']
                }
            )
            
    return {
        'statusCode': 200,
        'body': json.dumps('Image processed successfully')
    }
