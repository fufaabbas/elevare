import { describe, it, expect } from 'vitest';

describe('SendGrid API Key Validation', () => {
  it('should validate SendGrid API Key format', () => {
    const apiKey = process.env.SENDGRID_API_KEY;
    
    // SendGrid API keys start with "SG."
    expect(apiKey).toBeDefined();
    expect(apiKey).toMatch(/^SG\./);
    expect(apiKey?.length).toBeGreaterThan(20);
  });

  it('should be able to construct SendGrid request headers', () => {
    const apiKey = process.env.SENDGRID_API_KEY;
    
    const headers = {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    };

    expect(headers['Authorization']).toContain('Bearer SG.');
    expect(headers['Content-Type']).toBe('application/json');
  });

  it('should have valid email sending payload structure', () => {
    const payload = {
      personalizations: [{
        to: [{ email: 'test@example.com', name: 'Test User' }],
        subject: 'Test Email',
      }],
      from: { email: 'fufa.abbas@icloud.com', name: 'Fufa Abbas' },
      content: [{
        type: 'text/plain',
        value: 'Test content',
      }],
    };

    expect(payload.personalizations).toBeDefined();
    expect(payload.personalizations[0].to[0].email).toBe('test@example.com');
    expect(payload.from.email).toBe('fufa.abbas@icloud.com');
    expect(payload.content[0].type).toBe('text/plain');
  });
});
