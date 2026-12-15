async function test() {
  try {
    const res = await fetch('https://nivaranupcyclers.com/api/admin/login', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Origin': 'https://nivaranupcyclers.com'
      },
      body: JSON.stringify({ username: 'admin@9606', password: 'wrongpassword' })
    });
    console.log('Status:', res.status);
    console.log('Headers:', Object.fromEntries(res.headers.entries()));
    const text = await res.text();
    console.log('Body:', text);
  } catch (error) {
    console.error('Fetch failed:', error);
  }
}

test();
