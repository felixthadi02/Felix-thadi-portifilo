export function validateLead({name,phone}) {
  const errors={};
  const trimmedName=name.trim();
  const trimmedPhone=phone.trim();
  const digits=trimmedPhone.replace(/\D/g,'');
  if (trimmedName.length<2) errors.name='Enter your name using at least two characters.';
  if (!/^\+?[\d\s().-]+$/.test(trimmedPhone) || digits.length<7 || digits.length>15) errors.phone='Enter a valid phone number, including your country code if outside India.';
  return {errors,name:trimmedName,phone:trimmedPhone};
}
export function whatsappLink({name,phone,service}) {
  const message=`Hi Felix, I'm ${name}. I need help with ${service}. My contact number is ${phone}. I found you through your portfolio.`;
  return `https://wa.me/918179118725?text=${encodeURIComponent(message)}`;
}
