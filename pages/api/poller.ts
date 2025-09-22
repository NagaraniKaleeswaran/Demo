import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Demo: simulate fetching Gmail emails and classifying
    const fakeEmail = {
      id: '122',
      subject: 'Project update',
      body: 'This relates to Project Alpha',
      attachments: ['demo.pdf']
    };

    // Stub classification result
    const classification = {
      project: 'Project Alpha',
      confidence: 0.92
    };

    res.status(200).json({
      message: 'Poller ran successfully',
      email: fakeEmail,
      classification
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
