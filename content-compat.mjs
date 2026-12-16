import defaults from './content.json' with {type:'json'};

// Previous saves used fields from the reference homepage. Keep client edits by
// moving equivalent fields and retaining any edits to sections that were removed.
const previousHome = [
  "Research, analytics & advisory",
  "Clarity in a",
  "complex world.",
  "From market research to risk modelling, we help organisations and researchers make decisions grounded in evidence.",
  "Explore our services",
  "Talk to us",
  "Nairobi, Kenya",
  "Our expertise",
  "How we can help.",
  "Find support at every stage, from designing a study and collecting data to assessing risk and explaining what the results mean.",
  "Research, polls & surveys",
  "Understand the people and markets behind your next decision.",
  "Explore service",
  "Data science & analytics",
  "Turn complex datasets into clear findings you can act on.",
  "Explore service",
  "Actuarial & insurance",
  "Understand your exposure and make better-informed risk decisions.",
  "Explore service",
  "Academic research support",
  "Get expert guidance from the first research question through to your defence.",
  "Explore service",
  "Based in Nairobi",
  "Good analysis starts with",
  "the right question.",
  "We start with the decision or research question you’re facing, then choose a method that fits. You’ll know what the evidence supports and where uncertainty remains.",
  "How we work",
  "What are you working on?",
  "Tell us what you need to find out, assess or decide.",
  "Discuss your project"
];
const homeFieldMap = {0:0, 1:1, 2:2, 3:5, 4:7, 5:6};
const previousInsights = [[1,"Insights & publications"],[2,"Read the latest research or request a report from our team."]];
const previousFooterDescription = 'Research, analytics and advisory from Nairobi, Kenya.';

export function restoreContentDefaults(data) {
  const homepage = data.pages.index;
  if (homepage.fields.length !== previousHome.length) return data;

  const savedFields = homepage.fields;
  homepage.fields = structuredClone(defaults.pages.index.fields);
  const previousHomeEdits = [];
  savedFields.forEach((field, index) => {
    if (field.value === previousHome[index]) return;
    const replacementIndex = homeFieldMap[index];
    if (replacementIndex === undefined) previousHomeEdits.push({ label: field.label, value: field.value });
    else homepage.fields[replacementIndex].value = field.value;
  });
  if (previousHomeEdits.length) homepage.previousHomeEdits = previousHomeEdits;

  for (const [index, previous] of previousInsights) {
    const field = data.pages.insights.fields[index];
    if (field.value === previous) field.value = defaults.pages.insights.fields[index].value;
  }
  if (data.settings.tagline === previousFooterDescription) data.settings.tagline = defaults.settings.tagline;
  return data;
}

// Older saves have independent arrays for each section. Merge them in the same
// order as the page templates so the dashboard can keep every saved field.
export function consolidateSavedPages(data) {
  for (const page of ['about', 'services']) {
    const sections = defaults.pages[page].sections;
    if (data.pages[page].fields.length !== defaults.pages[page].fields.length) {
      data.pages[page].fields = sections.flatMap(({key, count}) => {
        const fields = data.pages[key]?.fields;
        if (fields?.length === count) return fields;
        let offset = 0;
        for (const section of sections) {
          if (section.key === key) break;
          offset += section.count;
        }
        return structuredClone(defaults.pages[page].fields.slice(offset, offset + count));
      });
    }
    data.pages[page].sections = sections;
    for (const {key} of sections.slice(1)) delete data.pages[key];
  }
  return data;
}
