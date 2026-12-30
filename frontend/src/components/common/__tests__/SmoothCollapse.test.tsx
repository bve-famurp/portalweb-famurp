import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { SmoothCollapse } from '../SmoothCollapse';

describe('SmoothCollapse', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('does not mount children while initially collapsed', () => {
    render(
      <SmoothCollapse isOpen={false}>
        <p>Contenido oculto</p>
      </SmoothCollapse>
    );

    expect(screen.queryByText('Contenido oculto')).not.toBeInTheDocument();
  });

  it('expands smoothly to grid-rows-[1fr] when opened and unmounts after collapse duration', () => {
    const { rerender } = render(
      <SmoothCollapse isOpen={false} durationMs={350}>
        <p>Contenido desplegable</p>
      </SmoothCollapse>
    );

    rerender(
      <SmoothCollapse isOpen={true} durationMs={350}>
        <p>Contenido desplegable</p>
      </SmoothCollapse>
    );

    const content = screen.getByText('Contenido desplegable');
    const gridWrapper = content.parentElement?.parentElement as HTMLElement;
    expect(gridWrapper.className).toContain('grid-rows-[0fr]');

    act(() => {
      vi.advanceTimersByTime(40);
    });
    expect(gridWrapper.className).toContain('grid-rows-[1fr]');

    rerender(
      <SmoothCollapse isOpen={false} durationMs={350}>
        <p>Contenido desplegable</p>
      </SmoothCollapse>
    );
    expect(gridWrapper.className).toContain('grid-rows-[0fr]');
    expect(screen.getByText('Contenido desplegable')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(screen.queryByText('Contenido desplegable')).not.toBeInTheDocument();
  });

  it('cancels pending unmount when reopened before the collapse transition finishes', () => {
    const { rerender } = render(
      <SmoothCollapse isOpen={true} durationMs={350}>
        <p>Contenido persistente</p>
      </SmoothCollapse>
    );

    rerender(
      <SmoothCollapse isOpen={false} durationMs={350}>
        <p>Contenido persistente</p>
      </SmoothCollapse>
    );

    act(() => {
      vi.advanceTimersByTime(150);
    });

    rerender(
      <SmoothCollapse isOpen={true} durationMs={350}>
        <p>Contenido persistente</p>
      </SmoothCollapse>
    );

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(screen.getByText('Contenido persistente')).toBeInTheDocument();
  });
});
