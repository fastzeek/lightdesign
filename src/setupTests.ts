import '@testing-library/jest-dom';
import 'jest-canvas-mock';
jest.mock('react-konva', () => ({ Stage: 'div', Layer: 'div', Rect: 'div', Circle: 'div', Line: 'div', Group: 'div', Text: 'div', Arc: 'div' }));
jest.mock('konva', () => ({ default: { KonvaEventObject: {} } }));
