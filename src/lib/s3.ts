import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const client = new S3Client({
  region: process.env.S3_REGION,
  endpoint: process.env.S3_ENDPOINT || undefined,
  forcePathStyle: !!process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
});

export async function presignUpload(key: string, contentType: string) {
  const cmd = new PutObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key, ContentType: contentType });
  return await getSignedUrl(client, cmd, { expiresIn: Number(process.env.S3_UPLOAD_TTL_SECONDS || 600) });
}

export async function presignDownload(key: string) {
  const cmd = new GetObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key });
  return await getSignedUrl(client, cmd, { expiresIn: Number(process.env.S3_DOWNLOAD_TTL_SECONDS || 600) });
}
