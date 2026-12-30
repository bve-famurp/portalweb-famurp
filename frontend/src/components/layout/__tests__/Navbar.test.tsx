import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../Navbar';

describe('Navbar Component', () => {
  it('renders "Preguntas Frecuentes" navigation button and calls onNavigate with "faq"', () => {
    const handleNavigate = vi.fn();
    render(<Navbar currentView="home" onNavigate={handleNavigate} />);

    const faqButtons = screen.getAllByRole('button', { name: 'Preguntas Frecuentes' });
    expect(faqButtons.length).toBeGreaterThan(0);

    fireEvent.click(faqButtons[0]);
    expect(handleNavigate).toHaveBeenCalledWith('faq');
  });

  it('renders "Recursos por Ciclo" in desktop and mobile menus and navigates to "cycle-resources"', () => {
    const handleNavigate = vi.fn();
    render(<Navbar currentView="home" onNavigate={handleNavigate} />);

    const desktopButton = screen.getByRole('button', { name: 'Recursos por Ciclo' });
    fireEvent.click(desktopButton);
    expect(handleNavigate).toHaveBeenCalledWith('cycle-resources');

    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    const allCycleButtons = screen.getAllByRole('button', { name: 'Recursos por Ciclo' });
    expect(allCycleButtons).toHaveLength(2);

    fireEvent.click(allCycleButtons[1]);
    expect(handleNavigate).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('button', { name: 'Cerrar menú' })).not.toBeInTheDocument();
  });
});
