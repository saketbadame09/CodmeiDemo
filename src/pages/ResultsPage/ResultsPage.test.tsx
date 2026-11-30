import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import { ResultsPage } from './ResultsPage';

function renderAt(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <ResultsPage />
    </MemoryRouter>
  );
}

describe('ResultsPage', () => {
  it('applies filters from URL on load', async () => {
    renderAt('/results?propertyType=villa&amenities=wifi,breakfast');
    expect(await screen.findByText('1 results')).toBeInTheDocument();
    expect(screen.getByText('Full Villa')).toBeInTheDocument();
  });

  it('amenities are AND (wifi + breakfast reduces results)', async () => {
    renderAt('/results');

    const user = userEvent.setup();

    await user.click(screen.getByLabelText('Free Wi-Fi'));
    expect(await screen.findByText('4 results')).toBeInTheDocument();

    await user.click(screen.getByLabelText('Breakfast included'));
    expect(await screen.findByText('2 results')).toBeInTheDocument();
  });

  it('shows empty state and can clear filters', async () => {
    renderAt('/results');
    const user = userEvent.setup();

    // Choose a combination that yields 0: propertyType=villa and breakfast only (no villa has only breakfast in mock)
    await user.click(screen.getByLabelText('Breakfast included'));
    await user.click(screen.getByLabelText('Villa'));

    expect(await screen.findByText('0 results')).toBeInTheDocument();
    expect(screen.getByText('No matching results for the selected filters.')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: 'Clear filters' })[0]);
    expect(await screen.findByText('6 results')).toBeInTheDocument();
  });
});
