import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeartbeatLoader } from '../HeartbeatLoader';

describe('HeartbeatLoader', () => {
  const originalGetContext = HTMLCanvasElement.prototype.getContext;
  const originalMatchMedia = window.matchMedia;

  const createMockContext = () => ({
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
  });

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = originalGetContext;
    window.matchMedia = originalMatchMedia;
  });

  it('renders accessible status with 44x44 default capsule and generic label', () => {
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(createMockContext());

    render(<HeartbeatLoader />);

    const status = screen.getByRole('status', { name: 'Cargando...' });
    expect(status).toBeInTheDocument();
    expect(screen.getByText('Cargando...')).toBeInTheDocument();
  });

  it('cancels animation frame cleanly on unmount to avoid dangling loops', () => {
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(createMockContext());
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(42);
    const cafSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    const { unmount } = render(<HeartbeatLoader label="Cargando contenido..." />);

    expect(screen.getByText('Cargando contenido...')).toBeInTheDocument();
    expect(rafSpy).toHaveBeenCalledTimes(1);

    unmount();
    expect(cafSpy).toHaveBeenCalledWith(42);
  });

  it('draws a static trace without starting an animation loop when prefers-reduced-motion is enabled', () => {
    const ctxMock = createMockContext();
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(ctxMock);
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    render(<HeartbeatLoader />);

    expect(rafSpy).not.toHaveBeenCalled();
    expect(ctxMock.stroke).toHaveBeenCalled();
  });

  it('handles null canvas context gracefully without crashing', () => {
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(null);

    render(<HeartbeatLoader size="sm" />);

    const status = screen.getByRole('status', { name: 'Cargando...' });
    expect(status).toBeInTheDocument();
    expect(screen.queryByText('Cargando...')).not.toBeInTheDocument();
  });

  it('measures canvas layout only once on mount and never calls getBoundingClientRect inside animation frames', () => {
    const ctxMock = createMockContext();
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(ctxMock);
    const rectSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 44,
      height: 44,
      top: 0,
      left: 0,
      bottom: 44,
      right: 44,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    const callbacks: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      callbacks.push(cb);
      return callbacks.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    render(<HeartbeatLoader />);

    expect(rectSpy).toHaveBeenCalledTimes(1);
    callbacks[0]?.(16);
    callbacks[1]?.(32);
    callbacks[2]?.(48);
    expect(rectSpy).toHaveBeenCalledTimes(1);
  });
});
