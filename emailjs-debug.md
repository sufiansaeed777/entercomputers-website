# EmailJS Debugging Steps

## 1. Check EmailJS Dashboard

Log into your EmailJS account at https://dashboard.emailjs.com and verify:

### Service Tab
- Service ID: `service_umzklmw` 
- Email service is connected (Gmail/Yahoo/etc)
- Service is Active

### Email Templates Tab  
- Template ID: `template_3j36wvt`
- Check template variables match exactly:
  - `{{user_name}}`
  - `{{user_email}}`
  - `{{message}}`

### Account
- Check your monthly email limit (200 for free plan)
- Verify your public key: `-hUqkKo1uy3dmBlgH`

## 2. Common Issues

1. **Template Variables Mismatch**
   - Your template must use the exact variable names we're sending
   - Check if "To Email" field in template is set correctly

2. **Service Not Connected**
   - Make sure your email service (Gmail/Yahoo) is properly connected
   - May need to re-authenticate

3. **Wrong Public Key**
   - Double-check the public key in Integration tab

## 3. Test in Browser Console

Open your website, go to Contact page, open console (F12) and run:

```javascript
// Check if emailjs is loaded
console.log(typeof emailjs);

// Try sending test email directly
emailjs.send('service_umzklmw', 'template_3j36wvt', {
    user_name: 'Test User',
    user_email: 'test@example.com',
    message: 'Test message from console'
}, '-hUqkKo1uy3dmBlgH')
.then(res => console.log('Success:', res))
.catch(err => console.log('Error:', err));
```

## 4. What error do you see?

When you try to send an email, what happens:
- Does the loading spinner appear?
- Check browser console for errors
- Do you see any alert messages?
- What specific error message appears in console?

Please share the exact error message from the console.