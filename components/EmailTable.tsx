'use client';
import React from 'react';

export default function EmailTable() {
  const emails = [
    { id: 1, subject: 'Demo Email', project: 'Project Alpha', attachment: 'demo.pdf' }
  ];

  return (
    <div style={{ padding: 16, borderRadius: 12, boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: 'white' }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Emails</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #e5e7eb', padding: 8 }}>ID</th>
            <th style={{ border: '1px solid #e5e7eb', padding: 8 }}>Subject</th>
            <th style={{ border: '1px solid #e5e7eb', padding: 8 }}>Project</th>
            <th style={{ border: '1px solid #e5e7eb', padding: 8 }}>Attachment</th>
          </tr>
        </thead>
        <tbody>
          {emails.map((e) => (
            <tr key={e.id}>
              <td style={{ border: '1px solid #e5e7eb', padding: 8 }}>{e.id}</td>
              <td style={{ border: '1px solid #e5e7eb', padding: 8 }}>{e.subject}</td>
              <td style={{ border: '1px solid #e5e7eb', padding: 8 }}>{e.project}</td>
              <td style={{ border: '1px solid #e5e7eb', padding: 8 }}>
                <a href={`/${e.attachment}`} style={{ color: '#0369a1', textDecoration: 'underline' }}>
                  {e.attachment}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
