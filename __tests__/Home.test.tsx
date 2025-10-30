import { render, screen, fireEvent } from '@testing-library/react';
import Home from '@/app/page';

describe('Home', () => {
  it('renders hero copy and default metrics', () => {
    render(<Home />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Limit phone time with reel-sized focus bursts'
    );

    const focusLabel = screen
      .getAllByText(/Focus bursts/i)
      .find((node) => node.classList.contains('metric-card__label'));
    const savedLabel = screen
      .getAllByText(/Saved screen time/i)
      .find((node) => node.classList.contains('metric-card__label'));

    expect(focusLabel?.closest('.metric-card')).toHaveTextContent('120');
    expect(savedLabel?.closest('.metric-card')).toHaveTextContent('90 min');
  });

  it('updates session metrics when sliders change', () => {
    render(<Home />);

    const dailyLimitSlider = screen.getByLabelText(/Daily limit/i);
    fireEvent.change(dailyLimitSlider, { target: { value: '60' } });

    const reelDurationSlider = screen.getByLabelText(/Reel duration/i);
    fireEvent.change(reelDurationSlider, { target: { value: '75' } });

    const focusLabel = screen
      .getAllByText(/Focus bursts/i)
      .find((node) => node.classList.contains('metric-card__label'));
    const savedLabel = screen
      .getAllByText(/Saved screen time/i)
      .find((node) => node.classList.contains('metric-card__label'));

    expect(focusLabel?.closest('.metric-card')).toHaveTextContent('48');
    expect(savedLabel?.closest('.metric-card')).toHaveTextContent('120 min');
  });
});
