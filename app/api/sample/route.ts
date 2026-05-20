import { getSample } from "../../../services/ollama-service";

export async function GET() {
  try {
    const content = await getSample();
    return Response.json({ content });
  } catch (error) {
    console.error("Failed to generate sample response", error);
    return Response.json(
      { error: "Failed to generate sample response" },
      { status: 500 },
    );
  }
}
