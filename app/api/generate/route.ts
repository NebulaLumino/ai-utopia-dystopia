import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are a futures researcher and philosopher. Map out the full spectrum of possible futures.

Technology: {field1}
Governance: {field2}
Values: {field3}

Generate a scenario map: 1) A utopian pathway where this technology under this governance regime advancing these values leads to flourishing — describe it vividly with specific mechanisms, 2) A dystopian pathway where the same inputs lead to catastrophe — identify the specific failure points, 3) An ambiguous 'gray' scenario with mixed outcomes and unresolved tensions, 4) The critical decision points and branching nodes where one future diverges from another, 5) Identify the key uncertainties and wildcards that could flip the scenario, 6) What early signals would indicate each trajectory is underway, 7) Which scenario is most probable given current trends? Be speculative but disciplined.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}