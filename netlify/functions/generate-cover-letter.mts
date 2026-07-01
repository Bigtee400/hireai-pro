import type { Context, Config } from "@netlify/functions";

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { jobDescription, resume, tone } = await req.json();

    if (!jobDescription || !resume) {
      return new Response(
        JSON.stringify({ error: "Missing jobDescription or resume" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const apiKey = Netlify.env.get("ANTHROPIC_API_KEY");

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "Server not configured. Missing API key." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const prompt = `Write a compelling, ${tone || "professional"} cover letter based on this resume and job description.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Write only the cover letter text, ready to send. No placeholders like [Company Name] unless that info isn't available.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return new Response(
        JSON.stringify({ error: "AI generation failed", detail: errText }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const text = data.content
      .filter((block: any) => block.type === "text")
      .map((block: any) => block.text)
      .join("\n");

    return new Response(JSON.stringify({ coverLetter: text }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: "Unexpected error", detail: String(err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

export const config: Config = {
  path: "/api/generate-cover-letter",
};
