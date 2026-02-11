provider "aws" {
  region                      = "us-east-1"
  access_key                  = "test"
  secret_key                  = "test"
  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    s3       = "http://localhost:4566"
    dynamodb = "http://localhost:4566"
    lambda   = "http://localhost:4566"
    iam      = "http://localhost:4566"
  }
}

# --- Storage ---
resource "aws_s3_bucket" "image_storage" {
  bucket = "cloud-gallery-storage-${random_id.suffix.hex}"
}

resource "random_id" "suffix" {
  byte_length = 4
}

# --- Database ---
resource "aws_dynamodb_table" "image_metadata" {
  name           = "CloudImageMetadata"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "ImageID"

  attribute {
    name = "ImageID"
    type = "S"
  }
}

# --- Compute (Lambda) ---
resource "aws_lambda_function" "image_processor" {
  filename      = "processor_payload.zip"
  function_name = "CloudImageProcessor"
  role          = aws_iam_role.lambda_exec.arn
  handler       = "lambda_function.lambda_handler"
  runtime       = "python3.9"

  environment {
    variables = {
      DYNAMODB_TABLE = aws_dynamodb_table.image_metadata.name
    }
  }
}

# --- Permissions ---
resource "aws_iam_role" "lambda_exec" {
  name = "cloud_gallery_lambda_role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Sid    = ""
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

# ... Additional IAM policies for S3 and DynamoDB would go here ...
