const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/jsrcompliance@gmail.com';

export async function submitContact(formData) {
  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...formData,
      _subject: `New JSR Compliance enquiry from ${formData.name}`,
      _replyto: formData.email,
      _template: 'table',
      _url: window.location.href,
    }),
  });

  const result = await response.json();
  if (!response.ok || result.success === false || result.success === 'false') {
    throw new Error(result.message || 'Could not send your message. Please try again.');
  }

  return result;
}
