export function getLocalReply(message: string): string {
  const text = message.toLowerCase();
  if (/budget|cost|price|quote|pricing|expensive/.test(text)) {
    return 'Every project starts with its requirements, not a fixed package. Share your goals, scope and an approximate budget in the enquiry form, and we can discuss a sensible starting point. The budget field is optional.';
  }
  if (/time|long|deadline|launch|timeline/.test(text)) {
    return 'Timelines depend on scope and requirements. We work through Discover, Strategize, Design, Engineer, Launch and Evolve. Tell us your ideal launch date in the enquiry form; it is an optional field.';
  }
  if (/logistic|shipping|delivery|transport/.test(text)) {
    return 'MJ Logistics is a future business division, clearly marked Coming Soon. It is not operational, and we are not accepting logistics orders. MJ Digital is the current active division.';
  }
  if (/project|start|contact|enquir|hire|hello|help/.test(text)) {
    return 'A good starting point is a short description of the problem you want to solve, who will use the solution and what success would look like. Use Start a Project to send your requirements through our enquiry form.';
  }
  if (/pwa|progressive|mobile|offline|app/.test(text)) {
    return 'We focus on progressive web applications: web-based products designed for practical, repeatable workflows. The Business Operations concept demonstrates the kind of interface we can explore. Offline support and installation depend on the agreed project requirements.';
  }
  if (/website|web|design|service|offer|do you/.test(text)) {
    return 'MJ Digital focuses on bespoke websites, progressive web applications and custom business software. We also explore digital workflows and business process digitization. The selected work section includes clearly labelled concept previews.';
  }
  if (/ai|artificial|real|human|bot/.test(text)) {
    return 'This is a local, scripted guide, not a live AI service. It can explain the site and suggest a starting point. A real AI backend can be connected later; for project enquiries, please use the form.';
  }
  return 'I can explain our services, process and the concept previews, or help you prepare a project enquiry. I am a local guide, not a live AI assistant. Try asking about services, timelines or budgets, or use Start a Project to share your idea.';
}
