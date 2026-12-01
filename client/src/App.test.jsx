import { render, screen } from '@testing-library/react';
import App from './App';
import { filterProjects } from './sections/Projects';
import { FALLBACK_PROJECTS } from './data/profile';

describe('Portfolio', () => {
  it('renders all main sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Saran');
    ['about', 'projects', 'experience', 'skills', 'contact'].forEach((id) => expect(document.getElementById(id)).toBeInTheDocument());
    expect(screen.getAllByText('ShopSphere').length).toBeGreaterThan(0);
  });

  it('filters projects', () => {
    expect(filterProjects(FALLBACK_PROJECTS, 'all')).toHaveLength(5);
    expect(filterProjects(FALLBACK_PROJECTS, 'featured')).toHaveLength(3);
    expect(filterProjects(FALLBACK_PROJECTS, 'realtime').map((p) => p.slug)).toEqual(['chatnest']);
  });
});
