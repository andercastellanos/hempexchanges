import { v2 as cloudinary } from "cloudinary";

export function generateUploadSignature(folder: string): {
  signature: string;
  timestamp: number;
  cloudName: string;
  apiKey: string;
} {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME ?? "";
  const apiKey = process.env.CLOUDINARY_API_KEY ?? "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET ?? "";

  const timestamp = Math.round(Date.now() / 1000);

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      folder,
      eager: "c_fill,w_800,h_800,q_auto,f_auto",
    },
    apiSecret,
  );

  return { signature, timestamp, cloudName, apiKey };
}
