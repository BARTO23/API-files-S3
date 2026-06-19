import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "@/lib/s3";

export async function POST(req: Request) {
  const formData = await req.formData();

  const file = formData.get("file") as File;

  if (!file) {
    return Response.json(
      { error: "Archivo requerido" },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(
    await file.arrayBuffer()
  );

  await s3.send(
    new PutObjectCommand({
      Bucket: "documentos",
      Key: file.name,
      Body: buffer,
    })
  );

  return Response.json({
    message: "Archivo subido",
  });
}