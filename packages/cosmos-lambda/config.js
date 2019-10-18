module.exports = {
  cosmosUrl: process.env.COSMOS_URL || 'http://localhost:1317',
  companyId: process.env.COMPANY_ID,
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
  bucketName: process.env.BUCKET_NAME || 'cosmos-test.pnyks.com',
};
