export function getLocalReply(message: string): string {
  const text = message.toLowerCase();
  if (/budget|cost|price|quote|pricing|expensive/.test(text)) {
    return 'Every project starts with its requirements, not a fixed package. Share your goals, scope and an approximate budget in the enquiry form, and we can discuss a sensible starting point. The budget field is optional.';
  }
  if (/time|long|deadline|launch|timeline/.test(text)) {
    return 'Timelines depend on scope and requirements. We work through Discover, Plan, Design, Build, Launch and Support. Tell us your ideal launch date in the enquiry form; it is an optional field.';
  }
  if (/logistic|shipping|delivery|transport|supply chain|admin/.test(text)) {
    return 'Logistics & supply chain solutions and business & administrative services are planned future services, clearly marked Coming Soon. They are not operational yet, and we are not accepting those orders. Website development, PWAs, custom business software and business automation are available now.';
  }
  if (/automat|workflow|manual|repetitive/.test(text)) {
    return 'Business automation means replacing repetitive manual steps — such as re-typing data, chasing approvals or compiling reports — with a clear digital workflow. Tell us which task takes the most time in the project description.';
  }
  if (/project|start|contact|enquir|hire|hello|help/.test(text)) {
    return 'A good starting point is a short description of the problem you want to solve, who will use the solution and what success would look like. Use “Start a Project” to send your requirements through the enquiry form, or “Explore Our Work” to see demonstrations first.';
  }
  if (/pwa|progressive|mobile|offline|app/.test(text)) {
    return 'A progressive web application (PWA) is an installable web application that gives an app-like experience without traditional app-store distribution. The Business Operations demonstration shows the kind of workspace we can build. Offline support and installation depend on the agreed project requirements.';
  }
  if (/portfolio|work|demo|example|project/.test(text)) {
    return 'The portfolio section contains three interactive demonstrations built with fictional sample data: a business operations PWA, a communication platform and an education portal. Use “Launch Demo” on any project card to try it in your browser.';
  }
  if (/website|web|design|service|offer|do you|build/.test(text)) {
    return 'JMT Core offers website development, progressive web applications, custom business software and business automation. Logistics technology, supply chain solutions and business administration solutions are planned future services, clearly marked Coming Soon.';
  }
  if (/ai|artificial|real|human|bot/.test(text)) {
    return 'This is a local, scripted guide, not a live AI service. It can explain the site and suggest a starting point. A real AI backend can be connected later; for project enquiries, please use the form.';
  }
  return 'I can explain our services, process and the interactive portfolio demonstrations, or help you prepare a project enquiry. I am a local guide, not a live AI assistant. Try asking about services, timelines or budgets, or use “Start a Project” to share your idea.';
}
