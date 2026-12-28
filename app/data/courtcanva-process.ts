import { studioPath } from './courtcanva-study';

export const courtJourneys = [
  {
    name: 'Version 1', heights: [40, 82, 98, 87, 44],
    stages: [
      { stage: 'Choose a template', short: 'Start', feeling: 'Curious', screen: '/courtcanva/Template List-1.png', preview: '/courtcanva/process/choose.webp', crop: [0, 0, 1512],
        action: 'Which court fits my site?', response: 'I can open a template to check its dimensions, but the preview covers my current plan.', alt: 'Template details open in a modal over the original editor' },
      { stage: 'Find a tool', short: 'Tools', feeling: 'Searching', screen: '/courtcanva/3D Preview Access Button.png', preview: '/courtcanva/process/tools.webp', crop: [0, 0, 1512],
        action: 'Where do I change the court?', response: 'Sports sit on the left and design tools run across the top. In testing, people struggled to spot the pale toolbar against the canvas.', alt: 'Top toolbar and left navigation in the original editor' },
      { stage: 'Check the cost', short: 'Cost', feeling: 'Unsure', screen: '/courtcanva/Template List.png', preview: '/courtcanva/process/quote.webp', crop: [0, 0, 1512],
        action: 'What does a larger court cost?', response: 'Court dimensions sit at the top, while the quote and deposit sit below the canvas. Comparing them means looking back and forth.', alt: 'Basketball court with dimensions at the top and the quotation below' },
      { stage: 'Preview in 3D', short: 'View', feeling: 'Hesitant', screen: '/courtcanva/3D Preview popup.png', preview: '/courtcanva/process/preview.webp', crop: [0, 0, 1512],
        action: 'Is this the final finish?', response: 'People missed the preview button and questioned what the rendering represented. Opening it also covered the editor.', alt: 'Original court preview in a modal with a rotation slider' },
      { stage: 'Review the cart', short: 'Cart', feeling: 'Checking', screen: '/courtcanva/Shopping Cart.png', preview: '/courtcanva/process/cart.webp', crop: [0, 0, 1512],
        action: 'How much is due now?', response: 'The cart separates each quote from its deposit. I can expand a row to check what the quote includes.', alt: 'Original cart with the quote details expanded and deposit amounts listed' },
    ],
  },
  {
    name: 'Version 2', heights: [46, 34, 53, 39, 28],
    stages: [
      { stage: 'Choose a template', short: 'Start', feeling: 'Comparing', screen: studioPath + 'templates.png', crop: [0, 0, 1512],
        action: 'Which layout should I start with?', response: 'I moved templates to a dedicated screen. Buyers can compare court markings and surfaces before opening the editor.', alt: 'Version 2 template cards for tennis, basketball and multi-sport courts' },
      { stage: 'Find a tool', short: 'Tools', feeling: 'Oriented', screen: studioPath + 'editor.png', crop: [0, 0, 1512],
        action: 'Which tool am I using?', response: 'The left rail names each tool. The highlighted tool and its settings show what the next edit will affect.', alt: 'Active Colors tool with its palette next to the court' },
      { stage: 'Check the cost', short: 'Cost', feeling: 'Comparing', screen: studioPath + 'dimensions.png', crop: [0, 0, 1512],
        action: 'How much did those extra metres add?', response: 'I put the sliders and estimate in one panel. Increasing length from 30 to 34 metres changes the estimate by $3,240.', alt: 'Size panel and court with the length slider at 34 metres' },
      { stage: 'Preview in 3D', short: 'View', feeling: 'Exploring', screen: studioPath + 'angle.png', crop: [0, 0, 1512],
        action: 'Can I adjust the plan in 3D?', response: 'The court tilts in place. Size controls stay available, so I can change the footprint without closing a preview.', alt: '3D View active in the editor next to the dimensions panel' },
      { stage: 'Review the cart', short: 'Cart', feeling: 'Ready to review', screen: studioPath + 'review.png', crop: [0, 0, 1512],
        action: 'Am I ordering the right court?', response: 'The cart shows the selected dimensions and material next to the total. I can check the configuration before checkout.', alt: 'The same court, dimensions, tile surface and total carried into the cart' },
    ],
  },
] as const;

export const courtPainPoints = [
  { label: 'Finding a tool', detail: 'People searched the top, side and bottom edges for editing controls.' },
  { label: 'Seeing the toolbar', detail: 'The pale toolbar blended into the canvas during longer sessions.' },
  { label: 'Trusting the preview', detail: 'People missed the 3D button and questioned how closely the preview matched the finished court.' },
];

// Relative luminance of the tool and canvas fills sampled from each UI screen.
export const courtLayouts = [
  { name: 'Top and bottom', label: 'A', surface: 'Tool strip', frame: 'edges', contrast: '1.18', tool: '#ffffff', canvas: '#ebecf0', src: '/courtcanva/3D Preview Access Button.png', preview: '/courtcanva/process/tools.webp',
    note: 'A wide canvas, but size and cost sit at opposite edges.' },
  { name: 'Right sidebar', label: 'B', surface: 'Side panel', frame: 'right', contrast: '7.51', tool: '#4a4a4a', canvas: '#ebecf0', src: '/courtcanva/Folder Design Preview-5.png', preview: '/courtcanva/process/sidebar.webp',
    note: 'Tools and price share a column. Opening templates on the left squeezes the court.' },
  { name: 'One working panel', label: 'V2', surface: 'Tool rail', frame: 'left', contrast: '14.46', tool: '#0f172b', canvas: '#e2e8f0', src: studioPath + 'dimensions.png', preview: studioPath + 'dimensions.png',
    note: 'I gave up some width to keep the total beside the controls. The panel folds away for a wider view.' },
];

// Sampled from the V1 editor (layout A) and V2 editor. The ratios below
// compare white button text with its fill, not the toolbar with the canvas.
export const courtPalette = [
  { role: 'Header', before: '#2C4E8A', after: '#0F172B',
    reason: 'I moved the header to navy to separate navigation from the court.' },
  { role: 'Side rail', before: '#7088B1', after: '#0F172B',
    reason: 'One continuous dark frame makes the tools easier to find.' },
  { role: 'Selection', before: '#FFFFFF', after: '#F54A00',
    reason: 'Orange links the active Size tool to its sliders.' },
  { role: 'Canvas', before: '#EBECF0', after: '#E2E8F0',
    reason: 'A slightly darker grey helps the white settings panel stand out.' },
  { role: 'Add to Cart', before: '#44BC84', after: '#0F172B',
    reason: 'Switching from green to navy raised contrast for the white label from 2.39∶1 to 17.83∶1.' },
];

export const courtType = [
  { sample: 'Select a Template', size: 24, weight: 700 },
  { sample: 'Community Multi-Sport', size: 16, weight: 700 },
  { sample: '$15,800', size: 14, weight: 700 },
  { sample: 'Multi • Performance Tiles', size: 12, weight: 400 },
];
