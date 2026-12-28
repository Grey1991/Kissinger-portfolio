import { COURTCANVA_CONTEXT as context } from '../../data/courtcanva-structure';
import { PortfolioImage } from '../ui/PortfolioImage';

export function CourtCanvaContext() {
  return <div className="mb-8">
    <div data-case-motion="title" className="flex items-center gap-3 mb-4">
      <PortfolioImage src={context.logo} alt="" className="h-12 w-12 object-contain" />
      <h3 className="case-study-heading">{context.name}</h3>
    </div>
    <p className="max-w-3xl">
      {context.introduction} <strong>{context.configuration}</strong>{context.options} <strong>{context.quotation}</strong>.
    </p>
  </div>;
}
