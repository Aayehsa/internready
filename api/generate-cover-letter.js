export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { profile, jobDescription } = req.body;

  if (!profile) {
    return res.status(400).json({ error: 'Missing profile data' });
  }

  const prompt = `Write a professional, concise internship cover letter (250-350 words) for the following student. Do not use placeholder brackets — write it as a finished, ready-to-send letter.

Student profile:
- Name: ${profile.name || 'the applicant'}
- Degree/Programme: ${profile.degree || 'not specified'}
- College: ${profile.college || 'not specified'}
- Skills: ${profile.skills || 'not specified'}
- Target role: ${profile.targetrole || 'not specified'}
- Projects: ${profile.projects || 'not specified'}
- Experience: ${profile.experience || 'not specified'}

Job description (if provided):
${jobDescription || 'No specific job description provided — write a strong general cover letter for the target role above.'}

Write only the final cover letter text, starting with "Dear Hiring Team," and ending with the student's name. No extra commentary before or after.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 700,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(500).json({ error: 'AI API error', detail: errText });
    }

    const data = await response.json();
    const text = data.content?.[0]?.text || 'Could not generate a cover letter right now.';

    return res.status(200).json({ letter: text });
  } catch (err) {
    return res.status(500).json({ error: 'Server error', detail: err.message });
  }
}