import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN ?? "",
});

const MODEL =
  "stability-ai/stable-diffusion-inpainting:a9758cbfbd5f3c2094457d996681af52552901e9dba9c52d87b90e5ec95d1c4c";

const POLL_INTERVAL_MS = 2000;
const MAX_WAIT_MS = 60_000;

function toDataUrl(input: string): string {
  if (input.startsWith("data:")) return input;
  return `data:image/jpeg;base64,${input}`;
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function visualizeRoom(
  roomImageBase64: string,
  slabImageUrl: string,
  slabName: string
): Promise<string> {
  if (!process.env.REPLICATE_API_TOKEN) {
    throw new Error("REPLICATE_API_TOKEN is not set");
  }

  const imageDataUrl = toDataUrl(roomImageBase64);
  const prompt = `high quality interior photo with ${slabName} marble flooring and walls, photorealistic, 8k`;

  // Start prediction
  let prediction = await replicate.predictions.create({
    version: MODEL.split(":")[1],
    input: {
      image: imageDataUrl,
      mask: "auto",
      prompt,
      negative_prompt: "blurry, low quality, cartoon, illustration, unrealistic",
      num_inference_steps: 30,
      guidance_scale: 7.5,
    },
  });

  if (prediction.error) {
    throw new Error(`Replicate rejected prediction: ${prediction.error}`);
  }

  // Poll until done or timeout
  const deadline = Date.now() + MAX_WAIT_MS;

  while (prediction.status !== "succeeded" && prediction.status !== "failed") {
    if (Date.now() > deadline) {
      // Cancel the hanging prediction so we don't waste credits
      await replicate.predictions.cancel(prediction.id).catch(() => null);
      throw new Error(
        `Visualization timed out after ${MAX_WAIT_MS / 1000}s (prediction: ${prediction.id})`
      );
    }

    await sleep(POLL_INTERVAL_MS);
    prediction = await replicate.predictions.get(prediction.id);
  }

  if (prediction.status === "failed") {
    throw new Error(
      `Replicate prediction failed: ${prediction.error ?? "unknown error"}`
    );
  }

  const output = prediction.output;
  const outputUrl = Array.isArray(output) ? output[0] : output;

  if (!outputUrl || typeof outputUrl !== "string") {
    throw new Error("Replicate returned no output URL");
  }

  return outputUrl;
}
