export function getGreeting(): {text: string; emoji: string} {
  const h = new Date().getHours();
  if (h < 12) return {text:"Good Morning", emoji:"☀️"};
  if (h < 17) return {text:"Good Afternoon", emoji:"🌤️"};
  return {text:"Good Evening", emoji:"🌙"};
}
