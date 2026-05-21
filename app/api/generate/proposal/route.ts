import { generateProposal } from "../../../../services/ollama-service";

export async function POST(request: Request) {
  try {
    const { businessName, targetDate, services } = await request.json();
    const content = await generateProposal({
      businessName,
      targetDate,
      services,
    });
    return new Response(JSON.stringify({ content }), { status: 200 });
  } catch (error) {
    console.error("Failed to generate sample response", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate sample response" }),
      { status: 500 },
    );
  }
}
