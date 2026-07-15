import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { render } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';
 
// Mock the hook so we control exactly what color it returns
jest.mock('@/hooks/use-theme-color', () => ({
  useThemeColor: jest.fn(),
}));
 
const mockUseThemeColor = useThemeColor as jest.Mock;
 
describe('ThemedView', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
 
  it('renders children correctly', () => {
    mockUseThemeColor.mockReturnValue('#ffffff');
 
    const { getByText } = render(
      <ThemedView>
        <Text>Hello world</Text>
      </ThemedView>
    );
 
    expect(getByText('Hello world')).toBeTruthy();
  });
 
  it('calls useThemeColor with lightColor/darkColor props and "background"', () => {
    mockUseThemeColor.mockReturnValue('#000000');
 
    render(<ThemedView lightColor="#fff" darkColor="#111" />);
 
    expect(mockUseThemeColor).toHaveBeenCalledWith(
      { light: '#fff', dark: '#111' },
      'background'
    );
  });
 
  it('applies the backgroundColor returned by useThemeColor', () => {
    mockUseThemeColor.mockReturnValue('#123456');
 
    const { getByTestId } = render(<ThemedView testID="themed-view" />);
    const view = getByTestId('themed-view');
 
    // style is an array: [{ backgroundColor }, style]
    const flattenedStyle = Array.isArray(view.props.style)
      ? Object.assign({}, ...view.props.style.filter(Boolean))
      : view.props.style;
 
    expect(flattenedStyle.backgroundColor).toBe('#123456');
  });
 
  it('merges custom style prop with the backgroundColor', () => {
    mockUseThemeColor.mockReturnValue('#abcdef');
 
    const { getByTestId } = render(
      <ThemedView testID="themed-view" style={{ padding: 10 }} />
    );
    const view = getByTestId('themed-view');
 
    const flattenedStyle = Array.isArray(view.props.style)
      ? Object.assign({}, ...view.props.style.filter(Boolean))
      : view.props.style;
 
    expect(flattenedStyle.backgroundColor).toBe('#abcdef');
    expect(flattenedStyle.padding).toBe(10);
  });
 
  it('passes through other View props (e.g. testID, accessibilityLabel)', () => {
    mockUseThemeColor.mockReturnValue('#ffffff');
 
    const { getByTestId } = render(
      <ThemedView testID="themed-view" accessibilityLabel="themed container" />
    );
 
    const view = getByTestId('themed-view');
    expect(view.props.accessibilityLabel).toBe('themed container');
  });
});
