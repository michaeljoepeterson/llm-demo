import ollama from "ollama";

export const getSample = async () => {
  const message = {
    role: "user",
    content:
      "Can you generate a sample proposal for a new project? This project should be for company XYZ and the services provided will be web development and design.",
  };
  const systemMessage = {
    role: "system",
    content:
      "You are a helpful assistant that will help our agency write robust project proposals.",
  };
  const response = await ollama.chat({
    model: "llama3.1:8b",
    messages: [systemMessage, message],
    stream: true,
  });
  let fullResponse = "";
  for await (const part of response) {
    const chunk = part.message.content ?? "";
    fullResponse += chunk;
    process.stdout.write(chunk);
  }
  return fullResponse;
};

export const generateProposal = async ({
  businessName,
  targetDate,
  services,
}: {
  businessName: string;
  targetDate: string;
  services: string;
}) => {
  const message = {
    role: "user",
    content: `Can you generate a proposal for ${businessName} with a target date of ${targetDate} and the following services: ${services}? For the price estimate use a rate of $150/hour and provide a breakdown of hours for each service, use market estimates to determine how many hours each service should take, but add at least 10 hours as buffer to these hours, use the buffered hours as the hours in the estimate. Do not indicate these are the buffered hours, just provide the total hours for each service.`,
  };
  const systemMessage = {
    role: "system",
    content:
      "You are a helpful assistant that will help our agency write robust project proposals.",
  };
  const response = await ollama.chat({
    model: "llama3.1:8b",
    messages: [systemMessage, message],
    stream: true,
  });
  let fullResponse = "";
  for await (const part of response) {
    const chunk = part.message.content ?? "";
    fullResponse += chunk;
    process.stdout.write(chunk);
  }
  return fullResponse;
};
