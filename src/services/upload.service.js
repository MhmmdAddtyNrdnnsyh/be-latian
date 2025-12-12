import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import s3 from "../config/s3.config.js";

export const uploadBufferToS3 = async (buffer, mimetype, key) => {
  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: mimetype,
    })
  );
  return key;
};

export const deleteBufferFromS3 = async (key) => {
  await s3.send(
    new DeleteObjectCommand({
      Bucket: process.env.AWS_BUCKET,
      Key: key,
    })
  );
};
