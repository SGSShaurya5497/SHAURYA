import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadSlabImage(
  buffer: Buffer,
  brandId: string
): Promise<{ imageUrl: string; cloudinaryPublicId: string }> {
  const result = await new Promise<{
    secure_url: string;
    public_id: string;
  }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `tessella/brands/${brandId}/slabs`,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (err, res) => (err ? reject(err) : resolve(res!))
    );
    stream.end(buffer);
  });

  return {
    imageUrl: result.secure_url,
    cloudinaryPublicId: result.public_id,
  };
}

export async function uploadFromUrl(
  url: string,
  folder: string
): Promise<{ imageUrl: string; cloudinaryPublicId: string }> {
  const result = await cloudinary.uploader.upload(url, {
    folder: `tessella/${folder}`,
    resource_type: "image",
  });
  return { imageUrl: result.secure_url, cloudinaryPublicId: result.public_id };
}

export const storageService = { uploadSlabImage, uploadFromUrl };
