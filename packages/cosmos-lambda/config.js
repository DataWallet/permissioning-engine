export const aws = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  bucketName: process.env.BUCKET_NAME || 'cosmos-test.pnyks.com',
};

export const server = {
  cosmosUrl: process.env.COSMOS_URL || 'http://localhost:1317',
  companyId: process.env.COMPANY_ID,
};
